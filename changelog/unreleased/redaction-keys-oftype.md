Type: internal

Connection-string redaction reads the builder keys with `OfType<string>()` instead of a cast in the loop (InspectCode PossibleNullReferenceException); behaviour is unchanged.
