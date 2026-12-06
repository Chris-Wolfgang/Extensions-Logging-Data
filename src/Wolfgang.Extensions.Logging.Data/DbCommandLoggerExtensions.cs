using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Data.Common;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.Linq;
using System.Reflection;
using Microsoft.Extensions.Logging;

namespace Wolfgang.Extensions.Logging.Data;

/// <summary>
/// Extension methods on <see cref="ILogger"/> for logging a SQL command's text
/// alongside its parameters, with opt-in redaction of sensitive parameter values.
/// </summary>
/// <remarks>
/// <para>
/// Two parameter-supplying styles are provided:
/// </para>
/// <list type="bullet">
/// <item>
/// An explicit <see cref="IReadOnlyDictionary{TKey, TValue}"/> of parameter name to
/// value — the lowest-overhead path.
/// </item>
/// <item>
/// A Dapper-style anonymous object (e.g. <c>new { id = 1, name = "abc" }</c>) — its
/// public readable properties are reflected into a dictionary and then logged via the
/// dictionary path. Per-type property accessors are cached so the reflection cost is
/// paid once per parameter type, not once per call.
/// </item>
/// </list>
/// <para>
/// Parameter-name matching for <c>excludedParameterNames</c> is case-insensitive and
/// prefix-tolerant: <c>@name</c>, <c>:name</c>, <c>?name</c>, and <c>name</c> are all
/// treated as the same parameter, so a connection's ADO.NET prefix convention does not
/// have to be known by the caller. The value of an excluded parameter is replaced with
/// <c>***</c> in the logged output; the parameter name itself is preserved so the shape
/// of the command is still visible.
/// </para>
/// </remarks>
public static class DbCommandLoggerExtensions
{
    private const string MessageTemplate =
        "DbCommand CommandText={CommandText} Parameters={Parameters}";

    private const string RedactedValue = "***";

    private const string ReflectionParametersTrimMessage =
        "The anonymous-object parameter overload reflects over the runtime type's public " +
        "properties, which the trimmer cannot statically preserve. In trimmed / Native AOT " +
        "applications, pass an IReadOnlyDictionary<string, object?> instead.";

    /// <summary>
    /// Per-type cache of "read the public properties of an instance of this type into a
    /// name/value dictionary" delegates. Building the property list via reflection is the
    /// expensive part of the anonymous-object path; caching it per <see cref="Type"/>
    /// means it happens once per parameter shape rather than once per call.
    /// </summary>
    private static readonly ConcurrentDictionary<Type, Func<object, IReadOnlyDictionary<string, object?>>> PropertyReaderCache = new();



    /// <summary>
    /// Logs the <paramref name="commandText"/> and its <paramref name="parameters"/> at
    /// <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">The command parameters, keyed by name.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>, or
    /// <paramref name="parameters"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// var p = new Dictionary&lt;string, object?&gt; { ["id"] = 1, ["password"] = "hunter2" };
    /// logger.LogCommandText("SELECT * FROM Users WHERE Id = @id", p, new[] { "password" });
    /// </code>
    /// </example>
    public static void LogCommandText(this ILogger logger, string commandText, IReadOnlyDictionary<string, object?> parameters)
    {
        LogCommandText(logger, commandText, parameters, Array.Empty<string>(), LogLevel.Information);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and its <paramref name="parameters"/> at the
    /// specified <paramref name="level"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">The command parameters, keyed by name.</param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>, or
    /// <paramref name="parameters"/> is <see langword="null"/>.
    /// </exception>
    public static void LogCommandText(this ILogger logger, string commandText, IReadOnlyDictionary<string, object?> parameters, LogLevel level)
    {
        LogCommandText(logger, commandText, parameters, Array.Empty<string>(), level);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and its <paramref name="parameters"/> at
    /// <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information, redacting the values of any parameters named in
    /// <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">The command parameters, keyed by name.</param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>,
    /// <paramref name="parameters"/>, or <paramref name="excludedParameterNames"/> is
    /// <see langword="null"/>.
    /// </exception>
    public static void LogCommandText(this ILogger logger, string commandText, IReadOnlyDictionary<string, object?> parameters, IEnumerable<string> excludedParameterNames)
    {
        LogCommandText(logger, commandText, parameters, excludedParameterNames, LogLevel.Information);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and its <paramref name="parameters"/> at the
    /// specified <paramref name="level"/>, redacting the values of any parameters named in
    /// <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">The command parameters, keyed by name.</param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>,
    /// <paramref name="parameters"/>, or <paramref name="excludedParameterNames"/> is
    /// <see langword="null"/>.
    /// </exception>
    public static void LogCommandText(this ILogger logger, string commandText, IReadOnlyDictionary<string, object?> parameters, IEnumerable<string> excludedParameterNames, LogLevel level)
    {
        if (logger is null)
        {
            throw new ArgumentNullException(nameof(logger));
        }

        if (commandText is null)
        {
            throw new ArgumentNullException(nameof(commandText));
        }

        if (parameters is null)
        {
            throw new ArgumentNullException(nameof(parameters));
        }

        if (excludedParameterNames is null)
        {
            throw new ArgumentNullException(nameof(excludedParameterNames));
        }

        if (!logger.IsEnabled(level))
        {
            return;
        }

        WriteCommandEntry(logger, commandText, parameters, excludedParameterNames, level);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and the public readable properties of the
    /// anonymous (or any) <paramref name="parameters"/> object at <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">
    /// An object whose public readable properties become the command parameters — e.g.
    /// <c>new { id = 1, name = "abc" }</c>. A dictionary
    /// (<see cref="IReadOnlyDictionary{TKey, TValue}"/> or <see cref="IDictionary{TKey, TValue}"/>
    /// of <see cref="string"/> to <see cref="object"/>, such as an <c>ExpandoObject</c>, or any
    /// non-generic <see cref="System.Collections.IDictionary"/>, such as
    /// <c>Dictionary&lt;string, string&gt;</c>) is read as its key/value pairs instead.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>, or
    /// <paramref name="parameters"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// logger.LogCommandText(
    ///     "SELECT * FROM Users WHERE Id = @id",
    ///     new { id = 1, password = "hunter2" },
    ///     new[] { "password" });
    /// </code>
    /// </example>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    public static void LogCommandText(this ILogger logger, string commandText, object parameters)
    {
        LogObjectCommandText(logger, commandText, parameters, Array.Empty<string>(), LogLevel.Information);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and the public readable properties of the
    /// <paramref name="parameters"/> object at the specified <paramref name="level"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">
    /// An object whose public readable properties become the command parameters. A dictionary
    /// (<see cref="IReadOnlyDictionary{TKey, TValue}"/> or <see cref="IDictionary{TKey, TValue}"/>
    /// of <see cref="string"/> to <see cref="object"/>, such as an <c>ExpandoObject</c>, or any
    /// non-generic <see cref="System.Collections.IDictionary"/>, such as
    /// <c>Dictionary&lt;string, string&gt;</c>) is read as its key/value pairs instead.
    /// </param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>, or
    /// <paramref name="parameters"/> is <see langword="null"/>.
    /// </exception>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    public static void LogCommandText(this ILogger logger, string commandText, object parameters, LogLevel level)
    {
        LogObjectCommandText(logger, commandText, parameters, Array.Empty<string>(), level);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and the public readable properties of the
    /// <paramref name="parameters"/> object at <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information, redacting
    /// the values of any properties named in <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">
    /// An object whose public readable properties become the command parameters. A dictionary
    /// (<see cref="IReadOnlyDictionary{TKey, TValue}"/> or <see cref="IDictionary{TKey, TValue}"/>
    /// of <see cref="string"/> to <see cref="object"/>, such as an <c>ExpandoObject</c>, or any
    /// non-generic <see cref="System.Collections.IDictionary"/>, such as
    /// <c>Dictionary&lt;string, string&gt;</c>) is read as its key/value pairs instead.
    /// </param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>,
    /// <paramref name="parameters"/>, or <paramref name="excludedParameterNames"/> is
    /// <see langword="null"/>.
    /// </exception>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    public static void LogCommandText(this ILogger logger, string commandText, object parameters, IEnumerable<string> excludedParameterNames)
    {
        LogObjectCommandText(logger, commandText, parameters, excludedParameterNames, LogLevel.Information);
    }



    /// <summary>
    /// Logs the <paramref name="commandText"/> and the public readable properties of the
    /// <paramref name="parameters"/> object at the specified <paramref name="level"/>, redacting
    /// the values of any properties named in <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="commandText">The SQL command text.</param>
    /// <param name="parameters">
    /// An object whose public readable properties become the command parameters. A dictionary
    /// (<see cref="IReadOnlyDictionary{TKey, TValue}"/> or <see cref="IDictionary{TKey, TValue}"/>
    /// of <see cref="string"/> to <see cref="object"/>, such as an <c>ExpandoObject</c>, or any
    /// non-generic <see cref="System.Collections.IDictionary"/>, such as
    /// <c>Dictionary&lt;string, string&gt;</c>) is read as its key/value pairs instead.
    /// </param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>,
    /// <paramref name="parameters"/>, or <paramref name="excludedParameterNames"/> is
    /// <see langword="null"/>.
    /// </exception>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    public static void LogCommandText(this ILogger logger, string commandText, object parameters, IEnumerable<string> excludedParameterNames, LogLevel level)
    {
        LogObjectCommandText(logger, commandText, parameters, excludedParameterNames, level);
    }



    /// <summary>
    /// Logs a live <see cref="DbCommand"/> — its <see cref="DbCommand.CommandText"/> and the
    /// name/value pairs of its <see cref="DbCommand.Parameters"/> — at <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="command">The command to log.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/> or <paramref name="command"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// using var command = connection.CreateCommand();
    /// command.CommandText = "SELECT * FROM Users WHERE Id = @id";
    /// logger.LogDbCommand(command);
    /// </code>
    /// </example>
    public static void LogDbCommand(this ILogger logger, DbCommand command)
    {
        LogDbCommand(logger, command, Array.Empty<string>(), LogLevel.Information);
    }



    /// <summary>
    /// Logs a live <see cref="DbCommand"/> at the specified <paramref name="level"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="command">The command to log.</param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/> or <paramref name="command"/> is <see langword="null"/>.
    /// </exception>
    public static void LogDbCommand(this ILogger logger, DbCommand command, LogLevel level)
    {
        LogDbCommand(logger, command, Array.Empty<string>(), level);
    }



    /// <summary>
    /// Logs a live <see cref="DbCommand"/> at <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information,
    /// redacting the values of any parameters named in <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="command">The command to log.</param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="command"/>, or
    /// <paramref name="excludedParameterNames"/> is <see langword="null"/>.
    /// </exception>
    public static void LogDbCommand(this ILogger logger, DbCommand command, IEnumerable<string> excludedParameterNames)
    {
        LogDbCommand(logger, command, excludedParameterNames, LogLevel.Information);
    }



    /// <summary>
    /// Logs a live <see cref="DbCommand"/> at the specified <paramref name="level"/>, redacting the
    /// values of any parameters named in <paramref name="excludedParameterNames"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="command">The command to log.</param>
    /// <param name="excludedParameterNames">
    /// Parameter names whose values should be redacted. Matching is case-insensitive and
    /// prefix-tolerant (<c>@name</c>, <c>:name</c>, <c>?name</c>, <c>name</c> are equivalent).
    /// </param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="command"/>, or
    /// <paramref name="excludedParameterNames"/> is <see langword="null"/>.
    /// </exception>
    public static void LogDbCommand(this ILogger logger, DbCommand command, IEnumerable<string> excludedParameterNames, LogLevel level)
    {
        if (logger is null)
        {
            throw new ArgumentNullException(nameof(logger));
        }

        if (command is null)
        {
            throw new ArgumentNullException(nameof(command));
        }

        if (excludedParameterNames is null)
        {
            throw new ArgumentNullException(nameof(excludedParameterNames));
        }

        if (!logger.IsEnabled(level))
        {
            return;
        }

        WriteCommandEntry(logger, command.CommandText ?? string.Empty, ToDictionary(command.Parameters), excludedParameterNames, level);
    }



    /// <summary>
    /// Shared body of the anonymous-object overloads: validates every argument and checks
    /// <c>ILogger.IsEnabled</c> before reflecting over <paramref name="parameters"/>, so a
    /// disabled level costs no reflection and no allocation.
    /// </summary>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/>, <paramref name="commandText"/>,
    /// <paramref name="parameters"/>, or <paramref name="excludedParameterNames"/> is
    /// <see langword="null"/>.
    /// </exception>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    private static void LogObjectCommandText(ILogger logger, string commandText, object parameters, IEnumerable<string> excludedParameterNames, LogLevel level)
    {
        if (logger is null)
        {
            throw new ArgumentNullException(nameof(logger));
        }

        if (commandText is null)
        {
            throw new ArgumentNullException(nameof(commandText));
        }

        if (parameters is null)
        {
            throw new ArgumentNullException(nameof(parameters));
        }

        if (excludedParameterNames is null)
        {
            throw new ArgumentNullException(nameof(excludedParameterNames));
        }

        if (!logger.IsEnabled(level))
        {
            return;
        }

        WriteCommandEntry(logger, commandText, ToDictionary(parameters), excludedParameterNames, level);
    }



    /// <summary>
    /// Renders the parameters and writes the entry. Callers have already validated every
    /// argument and checked <c>ILogger.IsEnabled</c>, so this does neither.
    /// </summary>
    private static void WriteCommandEntry(ILogger logger, string commandText, IReadOnlyDictionary<string, object?> parameters, IEnumerable<string> excludedParameterNames, LogLevel level)
    {
        var rendered = RenderParameters(parameters, excludedParameterNames);

        logger.Log
        (
            level,
            MessageTemplate,
            commandText,
            rendered
        );
    }



    /// <summary>
    /// Reads the name/value pairs of a <see cref="DbParameterCollection"/> into a dictionary,
    /// preserving each parameter's declared name (prefix and all) so the rendered output matches
    /// the command text. The last value wins if a name appears more than once. A parameter with
    /// no name (a positional <c>?</c> marker) is keyed by its 1-based position: <c>?1</c>,
    /// <c>?2</c>, and so on.
    /// </summary>
    /// <param name="parameters">The parameter collection to read. Must not be <see langword="null"/>.</param>
    /// <returns>A dictionary of parameter name to value, with <see cref="DBNull"/> normalized to <see langword="null"/>.</returns>
    /// <exception cref="ArgumentNullException">Thrown when <paramref name="parameters"/> is <see langword="null"/>.</exception>
    internal static IReadOnlyDictionary<string, object?> ToDictionary(DbParameterCollection parameters)
    {
        if (parameters is null)
        {
            throw new ArgumentNullException(nameof(parameters));
        }

        var result = new Dictionary<string, object?>(parameters.Count, StringComparer.Ordinal);
        var position = 0;
        foreach (DbParameter parameter in parameters)
        {
            position++;

            // Positional parameters (ODBC, OleDb, SQLite `?` markers) have no name. Keying them
            // all by "" would keep only the last value, so each gets its 1-based position.
            var name = string.IsNullOrEmpty(parameter.ParameterName)
                ? "?" + position.ToString(CultureInfo.InvariantCulture)
                : parameter.ParameterName;
            result[name] = parameter.Value is DBNull ? null : parameter.Value;
        }

        return result;
    }



    /// <summary>
    /// Reflects the public readable instance properties of <paramref name="parameters"/> into a
    /// name/value dictionary, caching the property accessors per <see cref="Type"/>.
    /// </summary>
    /// <param name="parameters">The object to read. Must not be <see langword="null"/>.</param>
    /// <returns>A dictionary of property name to value.</returns>
    /// <exception cref="ArgumentNullException">Thrown when <paramref name="parameters"/> is <see langword="null"/>.</exception>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    internal static IReadOnlyDictionary<string, object?> ToDictionary(object parameters)
    {
        if (parameters is null)
        {
            throw new ArgumentNullException(nameof(parameters));
        }

        // A caller that already has a dictionary can flow straight through rather than
        // paying the reflection path (this also covers the unlikely case of the object
        // overload being selected for a dictionary via an `object`-typed local).
        if (parameters is IReadOnlyDictionary<string, object?> dictionary)
        {
            return dictionary;
        }

        // Dictionary-shaped parameter bags that are not IReadOnlyDictionary<string, object?>
        // (it is not covariant): ExpandoObject implements only IDictionary<string, object>, and
        // Dictionary<string, string> / Dictionary<string, int> / Hashtable implement the
        // non-generic IDictionary. Reflecting over them would log the collection's own
        // properties (Count, Keys, Comparer) instead of the parameters.
        if (parameters is IDictionary<string, object?> genericDictionary)
        {
            return new Dictionary<string, object?>(genericDictionary, StringComparer.Ordinal);
        }

        if (parameters is System.Collections.IDictionary nonGenericDictionary)
        {
            var copy = new Dictionary<string, object?>(nonGenericDictionary.Count, StringComparer.Ordinal);
            foreach (System.Collections.DictionaryEntry entry in nonGenericDictionary)
            {
                // Dictionary keys are never null, so Convert.ToString never returns null here; the
                // fallback is for the nullable annotation only.
                // Stryker disable once String : equivalent mutant; the fallback is never reached.
                copy[Convert.ToString(entry.Key, CultureInfo.InvariantCulture) ?? string.Empty] = entry.Value;
            }

            return copy;
        }

        var reader = PropertyReaderCache.GetOrAdd(parameters.GetType(), BuildPropertyReader);
        return reader(parameters);
    }



    /// <summary>
    /// Builds a delegate that reads the public readable instance properties of objects of the
    /// given <paramref name="type"/> into a dictionary. Called once per type via the cache.
    /// </summary>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    private static Func<object, IReadOnlyDictionary<string, object?>> BuildPropertyReader(Type type)
    {
        var properties = type
            .GetProperties(BindingFlags.Instance | BindingFlags.Public)
            .Where(p => p.CanRead && p.GetIndexParameters().Length == 0)
            .ToArray();

        return instance =>
        {
            var result = new Dictionary<string, object?>(properties.Length, StringComparer.Ordinal);
            foreach (var property in properties)
            {
                result[property.Name] = ReadProperty(property, instance);
            }

            return result;
        };
    }



    /// <summary>
    /// Reads one property for logging. A getter that throws (a lazy-loading entity, a property
    /// that validates state) must not make the logging call throw, so its value is rendered as
    /// <c>&lt;error: ExceptionType&gt;</c> instead.
    /// </summary>
    [RequiresUnreferencedCode(ReflectionParametersTrimMessage)]
    private static object? ReadProperty(PropertyInfo property, object instance)
    {
        try
        {
            return property.GetValue(instance);
        }
        catch (TargetInvocationException ex)
        {
            return "<error: " + (ex.InnerException ?? ex).GetType().Name + ">";
        }
    }



    /// <summary>
    /// Renders the parameter set into an ordered, brace-wrapped string, replacing the values of
    /// excluded parameters with <see cref="RedactedValue"/>. Excluded-name matching strips a
    /// leading ADO.NET prefix (<c>@ : ?</c>) from both the parameter name and the excluded name
    /// and compares case-insensitively.
    /// </summary>
    private static string RenderParameters(IReadOnlyDictionary<string, object?> parameters, IEnumerable<string> excludedParameterNames)
    {
        var excluded = BuildExcludedNames(excludedParameterNames);

        var parts = new List<string>(parameters.Count);
        foreach (var kvp in parameters)
        {
            var isExcluded = excluded is not null && IsExcluded(kvp.Key, excluded);
            var value = isExcluded ? RedactedValue : FormatParameterValue(kvp.Value);
            parts.Add($"{kvp.Key}={value}");
        }

        return "{" + string.Join(", ", parts) + "}";
    }



    /// <summary>
    /// Formats a parameter value for the rendered parameter list. <see langword="null"/> renders as
    /// <c>null</c>; every other value is formatted with <see cref="CultureInfo.InvariantCulture"/> so
    /// numbers and dates log the same text on every host regardless of its current culture.
    /// </summary>
    private static string FormatParameterValue(object? value)
    {
        if (value is null)
        {
            return "null";
        }

        return Convert.ToString(value, CultureInfo.InvariantCulture) ?? string.Empty;
    }



    /// <summary>
    /// Normalises the excluded names once per call, or returns <see langword="null"/> when nothing
    /// is excluded (the common case: every 2- and 3-argument overload passes an empty list), so
    /// the caller skips the lookup entirely.
    /// </summary>
    private static List<string>? BuildExcludedNames(IEnumerable<string> excludedParameterNames)
    {
        List<string>? excluded = null;
        foreach (var name in excludedParameterNames.Where(static n => n is not null))
        {
            (excluded ??= new List<string>()).Add(NormalizeParameterName(name));
        }

        return excluded;
    }



    /// <summary>
    /// True when <paramref name="parameterName"/>, with one leading ADO.NET prefix ignored, equals
    /// one of the normalised <paramref name="excluded"/> names case-insensitively. Compares in
    /// place, so no normalised copy of the parameter name is allocated. Exclusion lists are a
    /// handful of names, so a linear scan is cheaper than building a hash set per call.
    /// </summary>
    private static bool IsExcluded(string parameterName, List<string> excluded)
    {
        var offset = HasParameterPrefix(parameterName) ? 1 : 0;
        var length = parameterName.Length - offset;
        foreach (var name in excluded)
        {
            if (name.Length == length
                && string.Compare(parameterName, offset, name, 0, length, StringComparison.OrdinalIgnoreCase) == 0)
            {
                return true;
            }
        }

        return false;
    }



    private static bool HasParameterPrefix(string name) =>
        name.Length > 0 && (name[0] == '@' || name[0] == ':' || name[0] == '?');



    /// <summary>
    /// Strips a single leading ADO.NET parameter-prefix character (<c>@ : ?</c>) so that
    /// <c>@name</c>, <c>:name</c>, <c>?name</c>, and <c>name</c> all normalize to <c>name</c>.
    /// </summary>
    private static string NormalizeParameterName(string name)
    {
        if (HasParameterPrefix(name))
        {
            return name.Substring(1);
        }

        return name;
    }
}
