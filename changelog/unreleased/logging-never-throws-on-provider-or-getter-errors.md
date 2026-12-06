type: fix

`LogDbConnection` now logs a `null` server version when the provider's `ServerVersion` throws `NotSupportedException`, `NotImplementedException` or a `DbException` (not only `InvalidOperationException`), and the anonymous-object `LogCommandText` overloads render a property whose getter throws as `<error: ExceptionType>` instead of throwing `TargetInvocationException`.
