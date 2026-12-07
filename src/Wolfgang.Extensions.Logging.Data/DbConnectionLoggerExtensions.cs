using System;
using System.Data;
using System.Data.Common;
using System.Linq;
using Microsoft.Extensions.Logging;

namespace Wolfgang.Extensions.Logging.Data;

/// <summary>
/// Extension methods on <see cref="ILogger"/> for logging <see cref="DbConnection"/> instances.
/// </summary>
/// <remarks>
/// The <see cref="DbConnection.ConnectionString"/> is parsed via
/// <see cref="DbConnectionStringBuilder"/> and every key whose name contains one of the secret
/// markers <c>password</c>, <c>pwd</c>, <c>secret</c>, <c>token</c>, <c>private_key</c>,
/// <c>privatekey</c>, <c>accesskey</c>, <c>accountkey</c>, <c>passcode</c> or <c>passphrase</c>
/// is removed before logging. That covers <c>Password</c> and <c>Pwd</c> as well as
/// provider-specific keywords such as <c>HexPassword</c>, <c>SSL Password</c>,
/// <c>Jet OLEDB:Database Password</c>, <c>private_key_pwd</c> and <c>SharedAccessKey</c>.
/// Matching is ordinal and case-insensitive. All other keys, including the user name
/// (<c>User ID</c>, <c>UID</c>, etc.), are preserved. A secret stored under a key name that
/// contains none of the markers is not recognised.
/// </remarks>
public static class DbConnectionLoggerExtensions
{
    /// <summary>
    /// Logged in place of a connection string that <see cref="DbConnectionStringBuilder"/> cannot
    /// parse. The raw string is never logged because it may contain a password.
    /// </summary>
    internal const string UnparseableConnectionStringPlaceholder = "<unparseable connection string redacted>";



    /// <summary>
    /// Substrings that mark a connection-string key as secret. A key is removed when its name
    /// contains any of them (ordinal, case-insensitive).
    /// </summary>
    private static readonly string[] SecretKeyMarkers =
    {
        "password",
        "pwd",
        "secret",
        "token",
        "private_key",
        "privatekey",
        "accesskey",
        "accountkey",
        "passcode",
        "passphrase",
    };



    private const string MessageTemplate =
        "DbConnection {ConnectionType} Database={Database} DataSource={DataSource} ServerVersion={ServerVersion} State={State} ConnectionTimeout={ConnectionTimeout} ConnectionString={ConnectionString}";



    /// <summary>
    /// Logs a single structured entry describing the <paramref name="connection"/> at
    /// <see cref="Microsoft.Extensions.Logging.LogLevel"/>.Information.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="connection">The connection to log.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/> or <paramref name="connection"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// using var connection = new SqlConnection(connectionString);
    /// await connection.OpenAsync();
    /// logger.LogDbConnection(connection);
    /// </code>
    /// </example>
    public static void LogDbConnection(this ILogger logger, DbConnection connection)
    {
        LogDbConnection(logger, connection, LogLevel.Information);
    }



    /// <summary>
    /// Logs a single structured entry describing the <paramref name="connection"/> at the
    /// specified <paramref name="level"/>.
    /// </summary>
    /// <param name="logger">The logger to write to.</param>
    /// <param name="connection">The connection to log.</param>
    /// <param name="level">The log level to write the entry at.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="logger"/> or <paramref name="connection"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// using var connection = new SqlConnection(connectionString);
    /// await connection.OpenAsync();
    /// logger.LogDbConnection(connection, LogLevel.Debug);
    /// </code>
    /// </example>
    public static void LogDbConnection(this ILogger logger, DbConnection connection, LogLevel level)
    {
        if (logger is null)
        {
            throw new ArgumentNullException(nameof(logger));
        }

        if (connection is null)
        {
            throw new ArgumentNullException(nameof(connection));
        }

        if (!logger.IsEnabled(level))
        {
            return;
        }

        var redactedConnectionString = RedactConnectionString(connection.ConnectionString);
        var serverVersion = TryGetServerVersion(connection);

        logger.Log
        (
            level,
            MessageTemplate,
            connection.GetType().FullName,
            connection.Database,
            connection.DataSource,
            serverVersion,
            connection.State,
            connection.ConnectionTimeout,
            redactedConnectionString
        );
    }



    /// <summary>
    /// Parses <paramref name="connectionString"/> via <see cref="DbConnectionStringBuilder"/>
    /// and removes every key whose name contains a secret marker (case-insensitive).
    /// </summary>
    /// <param name="connectionString">The raw connection string. May be <see langword="null"/> or empty.</param>
    /// <returns>
    /// The connection string with secret keys removed, <see cref="string.Empty"/> when the
    /// input is null or empty, or <see cref="UnparseableConnectionStringPlaceholder"/> when the
    /// input does not conform to the generic connection-string grammar.
    /// </returns>
    internal static string RedactConnectionString(string? connectionString)
    {
        if (string.IsNullOrEmpty(connectionString))
        {
            return string.Empty;
        }

        DbConnectionStringBuilder builder;
        try
        {
            builder = new DbConnectionStringBuilder
            {
                ConnectionString = connectionString
            };
        }
        catch (ArgumentException)
        {
            // The generic key=value; parser rejects some provider-specific strings (a bare file
            // path, an unbalanced quote). A logging helper must not take the caller's data path
            // down, and the raw string may hold a password, so log a fixed placeholder instead.
            return UnparseableConnectionStringPlaceholder;
        }

        // Collect first: the key collection cannot change while it is enumerated. Keys never
        // returns null, but some reference assemblies annotate it as nullable, so the empty
        // fallback keeps the analyzers quiet (InspectCode PossibleNullReferenceException).
        // Keys is a non-generic ICollection; OfType<string> types it without a cast.
        // Stryker disable once NullCoalescing : equivalent mutant; the fallback is never reached.
        var secretKeys = (builder.Keys ?? Array.Empty<string>())
            .OfType<string>()
            .Where(IsSecretKey)
            .ToList();

        foreach (var key in secretKeys)
        {
            builder.Remove(key);
        }

        // The getter never returns null, but the net462 / netstandard2.0 reference assemblies
        // annotate it as nullable, so the fallback stays for the compiler.
        // Stryker disable once String : equivalent mutant; the fallback is never reached.
        return builder.ConnectionString ?? string.Empty;
    }



    /// <summary>
    /// Returns <see langword="true"/> when <paramref name="key"/> contains any of the
    /// <see cref="SecretKeyMarkers"/> (ordinal, case-insensitive).
    /// </summary>
    /// <param name="key">A connection-string key name.</param>
    /// <returns><see langword="true"/> when the key holds a secret.</returns>
    internal static bool IsSecretKey(string key)
    {
        return SecretKeyMarkers.Any(marker => key.IndexOf(marker, StringComparison.OrdinalIgnoreCase) >= 0);
    }



    private static string? TryGetServerVersion(DbConnection connection)
    {
        if (connection.State != ConnectionState.Open)
        {
            return null;
        }

        try
        {
            return connection.ServerVersion;
        }
        // ServerVersion is optional diagnostic data: a closed-under-us connection throws
        // InvalidOperationException, a provider or wrapper that does not implement the abstract
        // getter throws NotSupportedException / NotImplementedException, and a dropped connection
        // can surface a DbException. None of them may escape a logging call.
        // Stryker disable once Block : equivalent mutant. Removing this block makes the method
        // fall through to Stryker's injected `return default;`, which is the same null.
        catch (Exception ex) when (ex is InvalidOperationException or NotSupportedException or NotImplementedException or DbException)
        {
            return null;
        }
    }
}
