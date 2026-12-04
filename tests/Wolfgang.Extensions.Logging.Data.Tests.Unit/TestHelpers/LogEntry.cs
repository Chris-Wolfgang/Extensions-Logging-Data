using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.Extensions.Logging;

namespace Wolfgang.Extensions.Logging.Data.Tests.Unit.TestHelpers;

internal sealed class LogEntry
{
    public LogEntry
    (
        LogLevel level,
        EventId eventId,
        string message,
        Exception? exception,
        IReadOnlyList<KeyValuePair<string, object?>>? values
    )
    {
        Level = level;
        EventId = eventId;
        Message = message;
        Exception = exception;
        Values = values;
    }

    public LogLevel Level { get; }

    public EventId EventId { get; }

    public string Message { get; }

    public Exception? Exception { get; }

    public IReadOnlyList<KeyValuePair<string, object?>>? Values { get; }

    public object? GetValue(string name)
    {
        if (Values is null)
        {
            return null;
        }

        return Values
            .FirstOrDefault(kvp => string.Equals(kvp.Key, name, StringComparison.Ordinal))
            .Value;
    }

    /// <summary>
    /// True when the structured-log values list contains the named property,
    /// regardless of whether the value is <see langword="null"/>. Used by
    /// tests that need to distinguish 'name present, value null' from
    /// 'name absent entirely' (the latter is a message-template regression
    /// that <see cref="GetValue(string)"/> can't surface on its own).
    /// </summary>
    public bool ContainsKey(string name)
    {
        if (Values is null)
        {
            return false;
        }

        return Values
            .Any(kvp => string.Equals(kvp.Key, name, StringComparison.Ordinal));
    }
}
