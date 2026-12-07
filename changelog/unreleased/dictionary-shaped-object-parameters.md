type: fix

The anonymous-object `LogCommandText` overloads now log the entries of an `ExpandoObject` (`IDictionary<string, object>`) or a non-generic `IDictionary` such as `Dictionary<string, string>`, with excluded keys redacted, instead of the collection's own properties (`Count`, `Keys`, ...) or nothing.
