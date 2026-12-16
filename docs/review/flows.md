# Review flow map — Extensions-Logging-Data

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library-tests-docs | `src/`, `tests/`, `benchmarks/`, `examples/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md`, `LICENSE` | 98 | 9.4k |
| 2 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx*`, `coverlet.runsettings`, `compat-suppressions.txt`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 67 | 14.8k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | redaction | Secrets never reach the log. Connection-string keys matching the secret markers (`password`, `pwd`, `secret`, `token`, `private_key`, `accesskey`, `SharedAccessKey`, …) are masked; an unparseable connection string logs the placeholder, not the raw text; excluded parameter names log `***` while the name stays. |
| I2 | name-matching | Excluded-parameter matching ignores case and one leading `@` / `:` / `?` prefix on both sides; positional (unnamed) parameters get stable `?N` names; dictionary keys use ordinal comparison. |
| I3 | culture-invariance | Parameter values, positions and non-string dictionary keys are formatted with the invariant culture; `null` renders as `null`. |
| I4 | is-enabled-first | Each public method checks `ILogger.IsEnabled(level)` before any parameter walk, reflection or string building; nothing is allocated or reflected when the level is off. |
| I5 | null-and-guards | Public entry points reject null `logger`, `command`, `connection`, `commandText` and `parameters` with `ArgumentNullException`; a null exclusion list behaves as documented by each overload. |
| I6 | aot-trim | The anonymous-object `LogCommandText` overloads carry `RequiresUnreferencedCode` and are the only reflection paths (ADR 0003); the dictionary and `DbCommand` overloads are trim and AOT safe; `TrimAnnotations` polyfills match the BCL attributes on older TFMs. |
| I7 | ef6-interception | `EntityFramework6Logging.AddLoggingInterceptors` registers each logger once (reference equality); the interceptors log before execution and log failures after, never swallow or alter the command, connection or transaction outcome. |
| I8 | api-stability | Every public-surface change is tracked in the PublicAPI files, is compatible with the package-validation baseline (`compat-suppressions.txt` entries justified), and keeps AssemblyVersion pinned per ADR 0002. |
| I9 | tfm-parity | Behaviour is the same on net462, netstandard2.0/2.1, net10.0 and net11.0 (core) and net462, net48, netstandard2.1 (EF6); netstandard2.0 is tested on net5.0 per ADR 0004. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation and benchmark floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Log a `DbCommand` | `DbCommandLoggerExtensions.LogDbCommand` overloads (level, excluded names) → `IsEnabled` → `ToDictionary(DbParameterCollection)` → `RenderParameters` (`BuildExcludedNames`, `IsExcluded`, `NormalizeParameterName`, `FormatParameterValue`) → `WriteCommandEntry` | I1 I2 I3 I4 I5 |
| F2 | Log command text with a dictionary | `LogCommandText(logger, commandText, IReadOnlyDictionary<string, object?>, …)` overloads → `IsEnabled` → `RenderParameters` → `WriteCommandEntry` | I1 I2 I3 I4 I5 |
| F3 | Log command text with an anonymous object | `LogCommandText(logger, commandText, object, …)` overloads → `LogObjectCommandText` → `ToDictionary(object)` (generic / non-generic dictionary passthrough, else `BuildPropertyReader` cached per type, `ReadProperty`) → `RenderParameters` | I1 I3 I4 I5 I6 |
| F4 | Log a `DbConnection` | `DbConnectionLoggerExtensions.LogDbConnection` overloads → `IsEnabled` → `DbConnectionStringBuilder` parse → secret-marker masking / `UnparseableConnectionStringPlaceholder` → log entry | I1 I3 I4 I5 |
| F5 | EF6 interception | `EntityFramework6Logging.AddLoggingInterceptors` overloads → `DbInterception` registration (`ReferenceEqualityComparer`) → `LoggingCommandInterceptor` (`*Executing` / `*Executed`), `LoggingConnectionInterceptor` (`Opening`/`Opened`/`Closing`/`Closed`, …), `LoggingTransactionInterceptor` → F1 / F4 | I1 I5 I7 I9 |
| F6 | Packaging and release | `Directory.Build.*` → pack (core + EntityFramework6) → PublicAPI analyzers → package validation baseline + `compat-suppressions.txt` / `Check-ApiCompatibility.ps1` → SourceLink / reproducible build / SBOM → `release.yaml` | I8 I9 I10 |
| F7 | CI gates | `pr.yaml` stages, `build-pr.ps1`, `tfm-parity.ps1`, coverage, stryker, fuzz, AOT smoke (`Tests.Aot`, `AotSmoke`), docs tests, benchmarks, CodeQL / semgrep / zizmor / license audit / security scans | I10 I6 I9 |
| F8 | Docs site | `docfx.yaml` → `docfx_project/` (`docfx.json`, `versions.json`, `public/version-picker.js`) → `Setup-GitHubPages.ps1` / `Validate-DocsDeploy.ps1` → gh-pages | I10 |
