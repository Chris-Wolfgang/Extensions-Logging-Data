Type: internal

The secret-key check in `DbConnectionLoggerExtensions` uses LINQ `Any` instead of a loop with an early return (InspectCode S3267); behaviour is unchanged.
