using System;
using System.Data;
using System.Data.Common;
using System.Diagnostics.CodeAnalysis;
using Microsoft.Extensions.Logging;
using Wolfgang.Extensions.Logging.Data.Tests.Unit.TestHelpers;
using Xunit;

namespace Wolfgang.Extensions.Logging.Data.Tests.Unit;

public class DbConnectionLoggerExtensionsTests
{
    [Fact]
    public void LogDbConnection_when_logger_is_null_throws_ArgumentNullException()
    {
        ILogger logger = null!;
        var connection = new FakeDbConnection();

        Assert.Throws<ArgumentNullException>(() => logger.LogDbConnection(connection));
    }



    [Fact]
    public void LogDbConnection_with_level_when_logger_is_null_throws_ArgumentNullException()
    {
        ILogger logger = null!;
        var connection = new FakeDbConnection();

        Assert.Throws<ArgumentNullException>(() => logger.LogDbConnection(connection, LogLevel.Warning));
    }



    [Fact]
    public void LogDbConnection_when_connection_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogDbConnection(null!));
    }



    [Fact]
    public void LogDbConnection_with_level_when_connection_is_null_throws_ArgumentNullException()
    {
        var logger = new RecordingLogger();

        Assert.Throws<ArgumentNullException>(() => logger.LogDbConnection(null!, LogLevel.Warning));
    }



    [Fact]
    public void LogDbConnection_when_log_level_is_disabled_writes_nothing()
    {
        var logger = new RecordingLogger { MinimumLevel = LogLevel.Warning };
        var connection = new FakeDbConnection();

        logger.LogDbConnection(connection, LogLevel.Information);

        Assert.Empty(logger.Entries);
    }



    [Fact]
    public void LogDbConnection_when_using_the_default_overload_logs_at_information()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection();

        logger.LogDbConnection(connection);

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
    public void LogDbConnection_when_a_level_is_specified_logs_at_that_level(LogLevel level)
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection();

        logger.LogDbConnection(connection, level);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(level, entry.Level);
    }



    [Fact]
    public void LogDbConnection_when_enabled_includes_database_data_source_state_timeout_in_log_values()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            DatabaseValue = "MyDb",
            DataSourceValue = "tcp:server.example.com",
            StateValue = ConnectionState.Open,
            ServerVersionValue = "16.0.1000",
            ConnectionTimeoutValue = 45
        };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal("MyDb", entry.GetValue("Database"));
        Assert.Equal("tcp:server.example.com", entry.GetValue("DataSource"));
        Assert.Equal(ConnectionState.Open, entry.GetValue("State"));
        Assert.Equal(45, entry.GetValue("ConnectionTimeout"));
        Assert.Equal("16.0.1000", entry.GetValue("ServerVersion"));
    }



    [Fact]
    public void LogDbConnection_when_enabled_includes_connection_type_full_name()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection();

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(typeof(FakeDbConnection).FullName, entry.GetValue("ConnectionType"));
    }



    [Fact]
    public void LogDbConnection_when_connection_is_closed_logs_null_server_version()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            StateValue = ConnectionState.Closed,
            ServerVersionValue = "ignored-because-closed"
        };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Null(entry.GetValue("ServerVersion"));
    }



    [Fact]
    public void LogDbConnection_when_server_version_throws_InvalidOperationException_logs_null_server_version()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            StateValue = ConnectionState.Open,
            ServerVersionException = new InvalidOperationException("not available")
        };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Null(entry.GetValue("ServerVersion"));
    }



    [Theory]
    [InlineData("NotSupported")]
    [InlineData("NotImplemented")]
    [InlineData("Db")]
    public void LogDbConnection_when_server_version_throws_a_provider_exception_logs_null_server_version(string exceptionKind)
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            StateValue = ConnectionState.Open,
            ServerVersionException = exceptionKind switch
            {
                "NotSupported" => new NotSupportedException("not supported"),
                "NotImplemented" => new NotImplementedException("not implemented"),
                _ => new FakeDbException("connection dropped"),
            }
        };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Null(entry.GetValue("ServerVersion"));
    }



    [Fact]
    public void LogDbConnection_when_server_version_throws_an_unrelated_exception_lets_it_escape()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            StateValue = ConnectionState.Open,
            ServerVersionException = new FormatException("a bug, not a provider limitation")
        };

        Assert.Throws<FormatException>(() => logger.LogDbConnection(connection));
    }



    [Fact]
    public void LogDbConnection_when_connection_string_has_a_password_redacts_it()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection
        {
            ConnectionString = "Server=foo;User ID=bob;Password=topsecret"
        };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        var redacted = (string)entry.GetValue("ConnectionString")!;
        Assert.DoesNotContain("topsecret", redacted, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("bob", redacted, StringComparison.OrdinalIgnoreCase);
    }



    [Fact]
    public void RedactConnectionString_when_input_is_null_returns_empty_string()
    {
        Assert.Equal(string.Empty, DbConnectionLoggerExtensions.RedactConnectionString(connectionString: null));
    }



    [Fact]
    public void RedactConnectionString_when_input_is_empty_returns_empty_string()
    {
        Assert.Equal(string.Empty, DbConnectionLoggerExtensions.RedactConnectionString(string.Empty));
    }



    [Fact]
    public void RedactConnectionString_when_Password_key_is_present_removes_it()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=foo;Password=secret");

        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };
        Assert.False(parsed.ContainsKey("Password"));
        Assert.True(parsed.ContainsKey("Server"));
    }



    [Fact]
    public void RedactConnectionString_when_Pwd_key_is_present_removes_it()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=foo;Pwd=secret");

        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };
        Assert.False(parsed.ContainsKey("Pwd"));
        Assert.True(parsed.ContainsKey("Server"));
    }



    [Theory]
    [InlineData("PASSWORD")]
    [InlineData("password")]
    [InlineData("PassWord")]
    [InlineData("PWD")]
    [InlineData("pwd")]
    [InlineData("Pwd")]
    public void RedactConnectionString_when_password_key_casing_varies_removes_it(string casing)
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString($"Server=foo;{casing}=secret");

        Assert.DoesNotContain("secret", redacted, StringComparison.OrdinalIgnoreCase);
    }



    [Theory]
    [InlineData("Data Source=a.db;HexPassword=ZQX53454352455431")]
    [InlineData("Provider=Microsoft.Jet.OLEDB.4.0;Jet OLEDB:Database Password=ZQXSECRET1")]
    [InlineData("Host=h;Username=u;SSL Password=ZQXSECRET2")]
    [InlineData("Server=h;Uid=u;CertificatePassword=ZQXSECRET3")]
    [InlineData("Account=a;User=u;private_key_pwd=ZQXSECRET4")]
    [InlineData("Account=a;User=u;token=ZQXSECRET5")]
    [InlineData("Data Source=o;User Id=u;Proxy Password=ZQXSECRET6")]
    [InlineData("Endpoint=sb://h/;SharedAccessKeyName=n;SharedAccessKey=ZQXSECRET7")]
    [InlineData("DefaultEndpointsProtocol=https;AccountName=a;AccountKey=ZQXSECRET8")]
    [InlineData("Server=h;Client Secret=ZQXSECRET9")]
    [InlineData("Server=h;Access Token=ZQXSECRET10")]
    [InlineData("Server=h;Passphrase=ZQXSECRET11")]
    [InlineData("Server=h;Passcode=ZQXSECRET12")]
    [InlineData("Server=h;PrivateKey=ZQXSECRET13")]
    [SuppressMessage("Major Code Smell", "S2068:Hard-coded credentials are security-sensitive",
        Justification = "Fake secrets (ZQX marker values) that the test feeds to RedactConnectionString to prove each provider-specific key is removed; not real credentials.")]
    public void RedactConnectionString_when_a_provider_specific_secret_key_is_present_removes_it(string connectionString)
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString(connectionString);

        Assert.DoesNotContain("ZQX", redacted, StringComparison.OrdinalIgnoreCase);
    }



    [Fact]
    public void RedactConnectionString_when_secret_keys_are_present_keeps_every_other_key()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=h;User ID=bob;SSL Password=s1;Database=d;Token=s2");

        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };
        Assert.Equal(3, parsed.Count);
        Assert.Equal("h", parsed["Server"]);
        Assert.Equal("bob", parsed["User ID"]);
        Assert.Equal("d", parsed["Database"]);
    }



    [Theory]
    [InlineData("Password", true)]
    [InlineData("hexpassword", true)]
    [InlineData("PWD", true)]
    [InlineData("client secret", true)]
    [InlineData("Access Token", true)]
    [InlineData("private_key_file", true)]
    [InlineData("PrivateKey", true)]
    [InlineData("SharedAccessKey", true)]
    [InlineData("AccountKey", true)]
    [InlineData("Passcode", true)]
    [InlineData("Passphrase", true)]
    [InlineData("Server", false)]
    [InlineData("User ID", false)]
    [InlineData("Database", false)]
    [InlineData("SharedAccessKeyName", true)]
    [InlineData("", false)]
    public void IsSecretKey_when_called_returns_whether_the_key_contains_a_secret_marker(string key, bool expected)
    {
        Assert.Equal(expected, DbConnectionLoggerExtensions.IsSecretKey(key));
    }



    [Fact]
    public void RedactConnectionString_when_User_ID_is_present_keeps_its_value()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=foo;User ID=bob;Password=secret");

        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };
        Assert.True(parsed.ContainsKey("User ID"));
        Assert.Equal("bob", parsed["User ID"]);
    }



    [Fact]
    public void RedactConnectionString_when_no_password_is_present_preserves_all_keys()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=foo;User ID=bob");

        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };
        Assert.Equal("foo", parsed["Server"]);
        Assert.Equal("bob", parsed["User ID"]);
    }



    [Fact]
    public void RedactConnectionString_when_both_Password_and_Pwd_are_present_removes_both_values()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString("Server=foo;Password=p1;Pwd=p2");

        Assert.DoesNotContain("p1", redacted, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("p2", redacted, StringComparison.OrdinalIgnoreCase);
    }



    [Theory]
    [InlineData("Server=foo;Password='hunter2")]
    [InlineData("Server=foo;Password=\"hunter2")]
    public void RedactConnectionString_when_connection_string_is_unparseable_returns_placeholder(string connectionString)
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString(connectionString);

        Assert.Equal
        (
            DbConnectionLoggerExtensions.UnparseableConnectionStringPlaceholder,
            redacted
        );
    }



    [Fact]
    public void LogDbConnection_when_connection_string_is_unparseable_still_logs_without_the_secret()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection { ConnectionString = "Server=foo;Password='hunter2" };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        var logged = (string)entry.GetValue("ConnectionString")!;
        Assert.DoesNotContain("hunter2", logged, StringComparison.Ordinal);
        Assert.Equal
        (
            DbConnectionLoggerExtensions.UnparseableConnectionStringPlaceholder,
            logged
        );
    }



    // T4 (test-quality audit) gap-fill: the prior suite verified every
    // logged FIELD individually, but never asserted that the structured
    // log entry actually carries all SEVEN named properties the
    // MessageTemplate declares. A future refactor that drops a parameter
    // from the template would not have been caught.
    [Fact]
    public void LogDbConnection_when_enabled_emits_all_seven_named_log_properties()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection();

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.NotNull(entry.GetValue("ConnectionType"));
        // Database/DataSource may be empty strings from the FakeDbConnection
        // defaults but the named slot must exist.
        Assert.True(entry.ContainsKey("Database"));
        Assert.True(entry.ContainsKey("DataSource"));
        Assert.True(entry.ContainsKey("ServerVersion"));
        Assert.True(entry.ContainsKey("State"));
        Assert.True(entry.ContainsKey("ConnectionTimeout"));
        Assert.True(entry.ContainsKey("ConnectionString"));
    }



    // T4 gap-fill: connection.ConnectionString may be null at the source
    // (e.g. a freshly-constructed DbConnection before any setter call).
    // The redaction layer turns null into string.Empty; verify the logged
    // value reflects that rather than NRE'ing or leaking 'null'.
    [Fact]
    public void LogDbConnection_when_connection_string_is_null_logs_empty_string()
    {
        var logger = new RecordingLogger();
        var connection = new FakeDbConnection { ConnectionString = null! };

        logger.LogDbConnection(connection);

        var entry = Assert.Single(logger.Entries);
        Assert.Equal(string.Empty, entry.GetValue("ConnectionString"));
    }



    // T4 gap-fill: the redaction round-trips through
    // DbConnectionStringBuilder — verify the output is itself a parseable
    // connection string (not malformed mid-redaction by stray semicolons,
    // quoting issues, etc.). The other RedactConnectionString_* tests
    // parse the result as a side check; this one makes the assertion the
    // intent.
    [Fact]
    public void RedactConnectionString_when_output_is_reparsed_DbConnectionStringBuilder_accepts_it()
    {
        var redacted = DbConnectionLoggerExtensions.RedactConnectionString(
            "Server=foo;Database=bar;User ID=bob;Password=hunter2;Connect Timeout=15");

        // No exception = the output is well-formed key=value;key=value pairs.
        var parsed = new DbConnectionStringBuilder { ConnectionString = redacted };

        Assert.Equal("foo", parsed["Server"]);
        Assert.Equal("bar", parsed["Database"]);
        Assert.Equal("bob", parsed["User ID"]);
        Assert.Equal("15", parsed["Connect Timeout"]);
    }
}



/// <summary>
/// Concrete <see cref="DbException"/> (the base type is abstract) for the ServerVersion tests.
/// </summary>
internal sealed class FakeDbException : DbException
{
    public FakeDbException(string message)
        : base(message)
    {
    }
}
