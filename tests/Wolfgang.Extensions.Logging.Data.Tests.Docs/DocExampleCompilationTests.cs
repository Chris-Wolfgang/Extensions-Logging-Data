using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

namespace Wolfgang.Extensions.Logging.Data.Tests.Docs;

/// <summary>
/// Compiles every <c>&lt;example&gt;&lt;code&gt;</c> block found in the XML-doc comments of
/// the source, catching "documentation rot" — an example that stops compiling because the
/// API it demonstrates was renamed, removed, or changed. Each block is wrapped in a minimal
/// async harness (ambient <c>logger</c> / <c>connection</c> / <c>connectionString</c> /
/// <c>command</c> are injected only when a block uses but does not declare them) and compiled
/// with Roslyn against the same reference set the test process runs on.
/// </summary>
public class DocExampleCompilationTests
{
    // Every regex here scans trusted, repo-local text; the timeout only bounds a pathological
    // backtrack so a bad pattern fails the test instead of hanging it (MA0009).
    private static readonly TimeSpan RegexTimeout = TimeSpan.FromSeconds(5);



    // A field rather than two params arguments: passing the chars directly resolves ambiguously
    // between the params overloads (S3220), and an inline array trips S3878.
    private static readonly char[] PathSeparators = { Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar };



    private static readonly (string Name, string Declaration)[] AmbientCandidates =
    {
        ("logger", "Microsoft.Extensions.Logging.ILogger logger = null!;"),
        ("connectionString", "string connectionString = null!;"),
        ("connection", "System.Data.Common.DbConnection connection = null!;"),
        ("command", "System.Data.Common.DbCommand command = null!;"),
    };

    public static IEnumerable<object[]> Examples()
    {
        var srcDir = FindSourceDirectory(AppContext.BaseDirectory);
        foreach (var file in Directory.EnumerateFiles(srcDir, "*.cs", SearchOption.AllDirectories))
        {
            // Skip build outputs — bin/obj can contain generated .cs (and copied
            // sources) that would be scanned needlessly.
            if (IsUnderBuildOutput(file))
            {
                continue;
            }

            var text = File.ReadAllText(file);
            var i = 0;
            foreach (var code in ExtractCodeBlocks(text))
            {
                i++;
                yield return new object[] { $"{Path.GetFileName(file)}#{i}", code };
            }
        }
    }

    [Theory]
    [MemberData(nameof(Examples))]
    public void DocExample_when_compiled_produces_no_errors(string id, string code)
    {
        var program = BuildProgram(code);

        var references = ((string)AppContext.GetData("TRUSTED_PLATFORM_ASSEMBLIES")!)
            .Split(Path.PathSeparator)
            .Where(p => p.Length > 0)
            .Select(p => (MetadataReference)MetadataReference.CreateFromFile(p))
            .ToList();

        var compilation = CSharpCompilation.Create
        (
            "DocExamples",
            new[] { CSharpSyntaxTree.ParseText(program) },
            references,
            new CSharpCompilationOptions(OutputKind.DynamicallyLinkedLibrary, nullableContextOptions: NullableContextOptions.Enable)
        );

        var errors = compilation.GetDiagnostics()
            .Where(d => d.Severity == DiagnosticSeverity.Error)
            .ToList();

        Assert.True
        (
            errors.Count == 0,
            $"Doc example {id} does not compile:{Environment.NewLine}{string.Join(Environment.NewLine, errors)}{Environment.NewLine}--- generated ---{Environment.NewLine}{program}"
        );
    }

    [Fact]
    public void FindSourceDirectory_when_no_ancestor_contains_the_src_project_throws_DirectoryNotFoundException()
    {
        var start = Path.Combine(Path.GetTempPath(), "logging-data-docs-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(start);

        try
        {
            var ex = Assert.Throws<DirectoryNotFoundException>(() => FindSourceDirectory(start));

            Assert.Contains(start, ex.Message, StringComparison.Ordinal);
        }
        finally
        {
            Directory.Delete(start);
        }
    }



    [Fact]
    public void Examples_when_the_docs_are_scanned_finds_at_least_one_example()
    {
        // Guards against the extraction silently finding nothing (e.g. a regex or path
        // regression) — which would make DocExample_when_compiled_produces_no_errors a vacuous green.
        Assert.NotEmpty(Examples());
    }

    private static string BuildProgram(string snippet)
    {
        var declared = new HashSet<string>(
            Regex.Matches(snippet, @"\b(?:using\s+)?var\s+(?<name>\w+)\s*=", RegexOptions.ExplicitCapture, RegexTimeout)
                 .Select(m => m.Groups["name"].Value));

        var ambient = new StringBuilder();
        foreach (var (name, declaration) in AmbientCandidates)
        {
            var usesIt = Regex.IsMatch(snippet, $@"\b{name}\b", RegexOptions.None, RegexTimeout);
            if (usesIt && !declared.Contains(name))
            {
                ambient.Append("        ").Append(declaration).Append('\n');
            }
        }

        return
            "using System;\n" +
            "using System.Collections.Generic;\n" +
            "using System.Data.Common;\n" +
            "using System.Data.SqlClient;\n" +
            "using System.Threading.Tasks;\n" +
            "using Microsoft.Extensions.Logging;\n" +
            "using Wolfgang.Extensions.Logging.Data;\n" +
            "internal class __DocExampleHarness\n{\n" +
            "    private async Task __RunAsync()\n    {\n" +
            ambient +
            snippet + "\n" +
            "        await Task.CompletedTask;\n" +
            "    }\n}\n";
    }

    private static IEnumerable<string> ExtractCodeBlocks(string fileText)
    {
        // Match a <code> ... </code> region inside a run of `///` comment lines.
        foreach (Match m in Regex.Matches(fileText, @"///\s*<code>\s*\r?\n(?<body>.*?)///\s*</code>", RegexOptions.Singleline, RegexTimeout))
        {
            var body = m.Groups["body"].Value;
            var lines = body.Split('\n')
                .Select(l => l.TrimEnd('\r'))
                .Select(StripDocPrefix)
                .ToList();
            var code = WebUtility.HtmlDecode(string.Join("\n", lines)).Trim();
            if (code.Length > 0)
            {
                yield return code;
            }
        }
    }

    private static string StripDocPrefix(string line)
    {
        var trimmed = line.TrimStart();
        if (trimmed.StartsWith("///", StringComparison.Ordinal))
        {
            trimmed = trimmed.Substring(3);
            if (trimmed.StartsWith(" ", StringComparison.Ordinal))
            {
                trimmed = trimmed.Substring(1);
            }
            return trimmed;
        }
        return line;
    }

    private static bool IsUnderBuildOutput(string path)
    {
        var parts = path.Split(PathSeparators);
        return parts.Any(p => string.Equals(p, "bin", StringComparison.OrdinalIgnoreCase)
                           || string.Equals(p, "obj", StringComparison.OrdinalIgnoreCase));
    }

    internal static string FindSourceDirectory(string startDirectory)
    {
        var dir = new DirectoryInfo(startDirectory);
        while (dir is not null)
        {
            var candidate = Path.Combine(dir.FullName, "src", "Wolfgang.Extensions.Logging.Data");
            if (Directory.Exists(candidate))
            {
                return candidate;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException(
            $"Could not locate src/Wolfgang.Extensions.Logging.Data walking up from {startDirectory}");
    }
}
