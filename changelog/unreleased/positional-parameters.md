type: fix

`LogDbCommand` now logs every unnamed (positional `?`) parameter, keyed by its 1-based position (`?1`, `?2`, ...), instead of collapsing them into one unlabelled entry holding only the last value.
