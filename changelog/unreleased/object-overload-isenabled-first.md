type: fix

The anonymous-object `LogCommandText` overloads now check `ILogger.IsEnabled` before reflecting over the parameter object, so a disabled level no longer reads its properties or allocates (about 240 bytes per call before).
