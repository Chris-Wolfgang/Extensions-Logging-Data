using System;
using System.Collections.Generic;
using Microsoft.Extensions.Logging;
using Wolfgang.Extensions.Logging.Data.Tests.Unit.TestHelpers;
using Xunit;

namespace Wolfgang.Extensions.Logging.Data.Tests.Unit;

public class DbCommandLoggerExtensionsTests
{
    private static Dictionary<string, object?> SampleParameters() => new()
    {
        ["id"] = 1,
        ["name"] = "abc"
    };



    [Fact]
    public void LogCommandText_dict_when_logger_is_null_throws_ArgumentNullException()
    {
        ILogger logger = null!;

        Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", SampleParameters()));
    }



    [Fact]
    public void LogCommandText_dict_when_commandText_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogCommandText(null!, SampleParameters()));
    }



    [Fact]
    public void LogCommandText_dict_when_parameters_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", (IReadOnlyDictionary<string, object?>)null!));
    }



    [Fact]
    public void LogCommandText_dict_when_excludedParameterNames_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", SampleParameters(), (IEnumerable<string>)null!));
    }



    [Fact]
    public void LogCommandText_dict_when_excludedParameterNames_is_null_names_excludedParameterNames_in_the_exception()
    {
        var logger = new RecordingLogger();

        var exception = Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", SampleParameters(), (IEnumerable<string>)null!));

        Assert.Equal("excludedParameterNames", exception.ParamName);
    }



    [Fact]
    public void LogCommandText_object_when_excludedParameterNames_is_null_names_excludedParameterNames_in_the_exception()
    {
        var logger = new RecordingLogger();

        var exception = Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", new { id = 1 }, (IEnumerable<string>)null!));

        Assert.Equal("excludedParameterNames", exception.ParamName);
    }



    [Fact]
    public void LogCommandText_object_when_logger_is_null_names_logger_in_the_exception()
    {
        ILogger logger = null!;

        var exception = Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", new { id = 1 }));

        Assert.Equal("logger", exception.ParamName);
    }



    [Fact]
    public void LogCommandText_object_when_commandText_is_null_names_commandText_in_the_exception()
    {
        var logger = new RecordingLogger();

        var exception = Assert.Throws<ArgumentNullException>(() => logger.LogCommandText(null!, new { id = 1 }));

        Assert.Equal("commandText", exception.ParamName);
    }



    [Fact]
    public void LogCommandText_object_when_parameters_is_null_and_level_is_disabled_still_throws()
    {
        var logger = new RecordingLogger { MinimumLevel = LogLevel.Warning };

        var exception = Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", (object)null!));

        Assert.Equal("parameters", exception.ParamName);
    }



    [Fact]
    public void LogCommandText_object_when_parameters_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogCommandText("SELECT 1", (object)null!));
    }



    [Fact]
    public void LogCommandText_when_log_level_is_disabled_writes_nothing()
    {
        var logger = new RecordingLogger { MinimumLevel = LogLevel.Warning };

        logger.LogCommandText("SELECT 1", SampleParameters(), LogLevel.Information);

        Assert.Empty(logger.Entries);
    }



    [Fact]
    public void LogCommandText_when_using_the_default_overload_logs_at_information()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT 1", SampleParameters());

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(LogLevel.Information, entry.Level);
    }



    [Theory]
    [InlineData(LogLevel.Trace)]
    [InlineData(LogLevel.Debug)]
    [InlineData(LogLevel.Information)]
    [InlineData(LogLevel.Warning)]
    [InlineData(LogLevel.Error)]
    [InlineData(LogLevel.Critical)]
    public void LogCommandText_when_a_level_is_specified_logs_at_that_level(LogLevel level)
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT 1", SampleParameters(), level);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(level, entry.Level);
    }



    [Fact]
    public void LogCommandText_when_given_a_dictionary_logs_command_text_and_parameters_in_log_values()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT * FROM Users WHERE Id = @id", SampleParameters());

        var entry = Assert.Single(logger.Entries);
        Assert.Equal("SELECT * FROM Users WHERE Id = @id", entry.GetValue("CommandText"));
        var rendered = (string)entry.GetValue("Parameters")!;
        Assert.Contains("id=1", rendered, StringComparison.Ordinal);
        Assert.Contains("name=abc", rendered, StringComparison.Ordinal);
    }



    [Fact]
    public void LogCommandText_when_a_dictionary_parameter_is_excluded_redacts_its_value()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { ["id"] = 1, ["password"] = "hunter2" };

        logger.LogCommandText("INSERT ...", parameters, new[] { "password" });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.DoesNotContain("hunter2", rendered, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("password=***", rendered, StringComparison.Ordinal);
        // Non-excluded values are still present.
        Assert.Contains("id=1", rendered, StringComparison.Ordinal);
    }



    [Theory]
    [InlineData("password")]   // bare
    [InlineData("@password")]  // SQL Server / MySQL
    [InlineData(":password")]  // Oracle
    [InlineData("?password")]  // ODBC positional-ish
    [InlineData("PASSWORD")]   // case-insensitive
    [InlineData("@PassWord")]  // prefix + casing
    public void LogCommandText_when_an_excluded_name_differs_by_prefix_or_case_still_redacts_it(string excludedName)
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { ["@password"] = "hunter2" };

        logger.LogCommandText("INSERT ...", parameters, new[] { excludedName });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.DoesNotContain("hunter2", rendered, StringComparison.OrdinalIgnoreCase);
    }




    [Theory]
    [InlineData("password", "password", true)]
    [InlineData(":password", "password", true)]
    [InlineData("password", "?password", true)]
    [InlineData("@password", "@@password", false)]  // "@password" normalises to "password", not "@password"
    [InlineData("@@password", "@password", false)]  // "@@password" normalises to "@password"
    [InlineData("@@password", "@@password", true)]
    [InlineData("@@password", ":@password", true)]
    [InlineData("pass", "password", false)]
    public void LogCommandText_when_names_carry_prefixes_redacts_only_names_that_normalise_to_the_excluded_name
    (
        string parameterName,
        string excludedName,
        bool redacted
    )
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { [parameterName] = "hunter2" };

        logger.LogCommandText("INSERT ...", parameters, new[] { excludedName });

        Assert.Equal
        (
            "{" + parameterName + "=" + (redacted ? "***" : "hunter2") + "}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_nothing_is_excluded_renders_every_value()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { ["@id"] = 1, ["name"] = "x" };

        logger.LogCommandText("SELECT ...", parameters, Array.Empty<string>());

        Assert.Equal("{@id=1, name=x}", Assert.Single(logger.Entries).GetValue("Parameters"));
    }



    [Fact]
    public void LogCommandText_when_given_an_object_reflects_public_properties_into_parameters()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT * FROM Users WHERE Id = @id", new { id = 7, name = "zoe" });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.Contains("id=7", rendered, StringComparison.Ordinal);
        Assert.Contains("name=zoe", rendered, StringComparison.Ordinal);
    }



    [Fact]
    public void LogCommandText_when_object_has_no_properties_logs_empty_parameter_set()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT 1", new { });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.Equal("{}", rendered);
    }



    [Fact]
    public void LogCommandText_when_an_object_property_is_null_renders_null_literal()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("UPDATE ...", new { id = 1, note = (string?)null });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.Contains("note=null", rendered, StringComparison.Ordinal);
    }



    [Fact]
    public void LogCommandText_when_parameters_are_given_renders_them_as_a_brace_wrapped_comma_separated_list()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?>(StringComparer.Ordinal)
        {
            ["@a"] = 1,
            ["@b"] = "x",
        };

        logger.LogCommandText("SELECT 1", parameters);

        Assert.Equal
        (
            "{@a=1, @b=x}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_a_parameter_name_is_empty_renders_it_without_throwing()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?>(StringComparer.Ordinal)
        {
            [string.Empty] = 1,
        };

        logger.LogCommandText("SELECT 1", parameters, new[] { "secret" });

        Assert.Equal
        (
            "{=1}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_object_has_indexers_or_write_only_properties_skips_them()
    {
        var logger = new RecordingLogger();
        var parameters = new ParametersWithIndexerAndWriteOnlyProperty { Id = 7, WriteOnly = "never-read" };
        Assert.Equal(3, parameters[3]);   // the indexer is a real, readable member

        logger.LogCommandText("SELECT 1", parameters);

        Assert.Equal
        (
            "{Id=7}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_log_level_is_disabled_does_not_read_the_object_parameters()
    {
        var logger = new RecordingLogger { MinimumLevel = LogLevel.Warning };
        var parameters = new ParametersWithReadCounter();

        logger.LogCommandText("SELECT 1", parameters);
        logger.LogCommandText("SELECT 1", parameters, LogLevel.Debug);
        logger.LogCommandText("SELECT 1", parameters, new[] { "id" });
        logger.LogCommandText("SELECT 1", parameters, new[] { "id" }, LogLevel.Information);

        Assert.Empty(logger.Entries);
        Assert.Equal(0, parameters.Reads);
    }



    [Fact]
    public void LogCommandText_when_log_level_is_enabled_reads_the_object_parameters_once()
    {
        var logger = new RecordingLogger();
        var parameters = new ParametersWithReadCounter();

        logger.LogCommandText("SELECT 1", parameters, LogLevel.Debug);

        Assert.Single(logger.Entries);
        Assert.Equal(1, parameters.Reads);
    }



#if NET8_0_OR_GREATER
    [Fact]
    public void LogCommandText_when_logger_is_disabled_and_parameters_are_an_object_does_not_allocate()
    {
        ILogger logger = Microsoft.Extensions.Logging.Abstractions.NullLogger.Instance;
        object parameters = new { id = 42, password = "hunter2" };
        var excluded = new[] { "password" };

        for (var i = 0; i < 3; i++)
        {
            logger.LogCommandText("SELECT 1", parameters, excluded);
        }

        var before = GC.GetAllocatedBytesForCurrentThread();
        for (var i = 0; i < 1000; i++)
        {
            logger.LogCommandText("SELECT 1", parameters, excluded);
        }
        var allocatedBytes = GC.GetAllocatedBytesForCurrentThread() - before;

        Assert.Equal(0, allocatedBytes);
    }



#endif
    [Fact]
    public void LogCommandText_when_a_property_getter_throws_renders_an_error_placeholder_for_it()
    {
        var logger = new RecordingLogger();
        var parameters = new ParametersWithThrowingGetter { Id = 7 };

        logger.LogCommandText("SELECT 1", parameters);

        Assert.Equal
        (
            "{Id=7, Lazy=<error: InvalidOperationException>}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_parameters_are_an_ExpandoObject_renders_its_members_and_redacts_excluded_ones()
    {
        var logger = new RecordingLogger();
        IDictionary<string, object?> expando = new System.Dynamic.ExpandoObject();
        expando["id"] = 1;
        expando["password"] = "s";

        logger.LogCommandText("SELECT 1", (object)expando, new[] { "password" });

        Assert.Equal
        (
            "{id=1, password=***}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_parameters_are_a_string_to_string_dictionary_renders_its_entries_and_redacts_excluded_ones()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, string> { ["id"] = "1", ["password"] = "s" };

        logger.LogCommandText("SELECT 1", parameters, new[] { "password" });

        Assert.Equal
        (
            "{id=1, password=***}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_parameters_are_a_Hashtable_with_a_non_string_key_renders_the_key_as_invariant_text()
    {
        var logger = new RecordingLogger();
        var parameters = new System.Collections.Hashtable { [1.5] = "x" };

        logger.LogCommandText("SELECT 1", parameters);

        Assert.Equal
        (
            "{1.5=x}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_object_has_mixed_value_types_renders_each_value()
    {
        var logger = new RecordingLogger();
        var when = new DateTime(2026, 6, 14, 0, 0, 0, DateTimeKind.Utc);

        logger.LogCommandText(
            "INSERT ...",
            new { id = 42, ratio = 1.5, active = true, when, tag = "x" });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.Contains("id=42", rendered, StringComparison.Ordinal);
        Assert.Contains("ratio=1.5", rendered, StringComparison.Ordinal);
        Assert.Contains("active=True", rendered, StringComparison.Ordinal);
        Assert.Contains("tag=x", rendered, StringComparison.Ordinal);
    }



    [Fact]
    public void LogCommandText_when_an_object_property_is_excluded_redacts_its_value()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("INSERT ...", new { user = "bob", password = "hunter2" }, new[] { "password" });

        var rendered = (string)Assert.Single(logger.Entries).GetValue("Parameters")!;
        Assert.DoesNotContain("hunter2", rendered, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("password=***", rendered, StringComparison.Ordinal);
        Assert.Contains("user=bob", rendered, StringComparison.Ordinal);
    }



    [Fact]
    public void LogCommandText_when_object_overload_is_given_a_level_logs_at_that_level()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("SELECT 1", new { id = 1 }, LogLevel.Debug);

        Assert.Equal(LogLevel.Debug, Assert.Single(logger.Entries).Level);
    }



    [Fact]
    public void LogCommandText_when_object_overload_is_given_excluded_names_and_a_level_redacts_and_logs_at_that_level()
    {
        var logger = new RecordingLogger();

        logger.LogCommandText("INSERT ...", new { user = "bob", password = "hunter2" }, new[] { "password" }, LogLevel.Warning);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(LogLevel.Warning, entry.Level);
        Assert.Equal("{user=bob, password=***}", entry.GetValue("Parameters"));
    }



    [Fact]
    public void LogCommandText_when_several_names_are_excluded_redacts_each_of_them()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { ["id"] = 1, ["password"] = "hunter2", ["pin"] = "1234" };

        logger.LogCommandText("INSERT ...", parameters, new[] { "password", "pin" });

        Assert.Equal
        (
            "{id=1, password=***, pin=***}",
            Assert.Single(logger.Entries).GetValue("Parameters")
        );
    }



    [Fact]
    public void LogCommandText_when_a_value_formats_to_null_renders_an_empty_value()
    {
        var logger = new RecordingLogger();
        var parameters = new Dictionary<string, object?> { ["value"] = new NullFormattingValue() };

        logger.LogCommandText("SELECT 1", parameters);

        Assert.Equal("{value=}", Assert.Single(logger.Entries).GetValue("Parameters"));
    }



    [Fact]
    public void ToDictionary_when_the_parameter_collection_is_null_throws_ArgumentNullException()
    {
        var exception = Assert.Throws<ArgumentNullException>
        (
            () => DbCommandLoggerExtensions.ToDictionary((System.Data.Common.DbParameterCollection)null!)
        );

        Assert.Equal("parameters", exception.ParamName);
    }



    [Fact]
    public void ToDictionary_when_called_repeatedly_returns_consistent_results_from_cached_accessors()
    {
        // Two anonymous instances of the same shape exercise the per-type cache
        // (first call builds the reader, second reuses it). Both must render the
        // same property set — a cache that returned stale or wrong accessors
        // would surface as a mismatch here.
        var first = DbCommandLoggerExtensions.ToDictionary(new { id = 1, name = "a" });
        var second = DbCommandLoggerExtensions.ToDictionary(new { id = 2, name = "b" });

        Assert.Equal(new[] { "id", "name" }, first.Keys);
        Assert.Equal(new[] { "id", "name" }, second.Keys);
        Assert.Equal(1, first["id"]);
        Assert.Equal(2, second["id"]);
    }



    [Fact]
    public void ToDictionary_when_given_a_dictionary_passes_it_through_without_reflection()
    {
        var dict = new Dictionary<string, object?> { ["id"] = 1 };

        var result = DbCommandLoggerExtensions.ToDictionary(dict);

        Assert.Same(dict, result);
    }



    /// <summary>A value whose <see cref="object.ToString"/> returns <see langword="null"/>.</summary>
    private sealed class NullFormattingValue
    {
        public override string ToString() => null!;
    }
}



/// <summary>
/// Declares the write-only property of <see cref="ParametersWithIndexerAndWriteOnlyProperty"/>.
/// Implementing it keeps that property an instance member, which is what the anonymous-object
/// overloads reflect over, without a setter that has to touch instance state.
/// </summary>
internal interface IHasWriteOnlyProperty
{
#pragma warning disable S2376, CA1044 // Write-only on purpose: the reader must skip it.
    string WriteOnly { set; }
#pragma warning restore S2376, CA1044
}



/// <summary>
/// Parameter object with an indexer and a write-only property, neither of which the
/// anonymous-object overloads may read: only <see cref="Id"/> is a readable, non-indexed
/// property.
/// </summary>
internal sealed class ParametersWithIndexerAndWriteOnlyProperty : IHasWriteOnlyProperty
{
    public int Id { get; set; }

#pragma warning disable S2376, CA1044 // Write-only on purpose: the reader must skip it.
    public string WriteOnly
    {
        set => _ = value;
    }
#pragma warning restore S2376, CA1044

    public int this[int index] => index;
}



/// <summary>
/// Parameter object whose second property throws when read, like a lazy-loading entity whose
/// context has been disposed.
/// </summary>
internal sealed class ParametersWithThrowingGetter
{
    // Instance state, so the throwing getter reads like a real lazy-loading property and is not
    // a static-property candidate (InspectCode S2325); the tests reflect over instance members.
    private readonly string _disposedMessage = "The context has been disposed.";

    public int Id { get; set; }

    public string Lazy => throw new InvalidOperationException(_disposedMessage);
}



/// <summary>
/// Parameter object that counts how often its property is read, to prove the anonymous-object
/// overloads do not reflect over it when the level is disabled.
/// </summary>
internal sealed class ParametersWithReadCounter
{
    public int Reads { get; private set; }

    public int Id
    {
        get
        {
            Reads++;
            return 1;
        }
    }
}
