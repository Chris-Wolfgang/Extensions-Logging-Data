type: internal

Both packages now depend on `Microsoft.Extensions.Logging.Abstractions` 11.0.0 (0.3.1 shipped with 10.0.11), on every target framework including `net462`, `netstandard2.0` and `netstandard2.1`. `Microsoft.Extensions.Logging` and `Microsoft.Data.Sqlite` moved too, but only as test and benchmark dependencies.
