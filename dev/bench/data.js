window.BENCHMARK_DATA = {
  "lastUpdate": 1798153694042,
  "repoUrl": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "745c6eeaec90b7e651f1fcb7c7a298c45e412207",
          "message": "Merge pull request #72 from Chris-Wolfgang/vNext\n\nRelease v0.1.1: canonical maintenance round + AssemblyVersion fix",
          "timestamp": "2026-06-11T20:22:18-04:00",
          "tree_id": "79920371d2e33abfb48ad186a2605c3204a859ec",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/745c6eeaec90b7e651f1fcb7c7a298c45e412207"
        },
        "date": 1781223830842,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.001812749852736791,
            "unit": "ns",
            "range": "± 0.0031397748463531223"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3234.824961344401,
            "unit": "ns",
            "range": "± 53.99431431181469"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3281.5537338256836,
            "unit": "ns",
            "range": "± 51.78219206885666"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac589db832c89a38a41eefbb2a201019f726e7c9",
          "message": "Merge pull request #127 from Chris-Wolfgang/release/v0.1.1-prep\n\nRelease v0.1.1 prep: CHANGELOG entry + PublicAPI baseline",
          "timestamp": "2026-06-11T21:54:21-04:00",
          "tree_id": "56f86f4f3fafc9170bef059c6d7f7a5a5846359a",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/ac589db832c89a38a41eefbb2a201019f726e7c9"
        },
        "date": 1781229353592,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0010442597170670827,
            "unit": "ns",
            "range": "± 0.0018087108862576882"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3258.8899167378745,
            "unit": "ns",
            "range": "± 8.83521924112885"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3133.5257568359375,
            "unit": "ns",
            "range": "± 24.83513125600716"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6026ad780a469b6b84ea97a765b625baa9bd634",
          "message": "Merge pull request #131 from Chris-Wolfgang/feature/3-log-command-text\n\nAdd LogCommandText with Dapper-style anonymous-object overloads (closes #3)",
          "timestamp": "2026-06-19T12:17:16-04:00",
          "tree_id": "ee69fc8a05e62a2be47ab5990e01a82bfdb28e5a",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/a6026ad780a469b6b84ea97a765b625baa9bd634"
        },
        "date": 1781885984141,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 324.3123927116394,
            "unit": "ns",
            "range": "± 1.6370779383730016"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 433.0786301294963,
            "unit": "ns",
            "range": "± 1.7572285247442316"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0008657922347386678,
            "unit": "ns",
            "range": "± 0.0014995961393659725"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 100.81561787923177,
            "unit": "ns",
            "range": "± 1.2437760541224967"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2643.7482732137046,
            "unit": "ns",
            "range": "± 2.933350833986856"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2654.855298360189,
            "unit": "ns",
            "range": "± 18.134692459398796"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97a86cb7d5c93224620774c03ec258cbc8f57cdb",
          "message": "Merge pull request #134 from Chris-Wolfgang/dependabot/github_actions/github-actions-39b8605068\n\nBump the github-actions group with 2 updates",
          "timestamp": "2026-06-26T19:38:54-04:00",
          "tree_id": "aedc2e39f6489203b2f0be8c36e6af82ed322bd2",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/97a86cb7d5c93224620774c03ec258cbc8f57cdb"
        },
        "date": 1782517276682,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 313.0269281069438,
            "unit": "ns",
            "range": "± 0.3115122390856967"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 472.41882038116455,
            "unit": "ns",
            "range": "± 2.312216034460389"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 99.04685320456822,
            "unit": "ns",
            "range": "± 0.24453938973433587"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0003577092041571935,
            "unit": "ns",
            "range": "± 0.0004992603861511299"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2634.7170766194663,
            "unit": "ns",
            "range": "± 2.8997047827051388"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2621.0166651407876,
            "unit": "ns",
            "range": "± 9.860726193499469"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10b174b501b007ad5f2efa448e6c2ba23532920c",
          "message": "Merge pull request #137 from Chris-Wolfgang/fix/publicapi-nullability-markers\n\nNormalize PublicAPI.Shipped.txt to canonical nullable-annotated format",
          "timestamp": "2026-06-27T13:37:34-04:00",
          "tree_id": "3182d29478e684f421e2f0e9752d20bb4bce97c6",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/10b174b501b007ad5f2efa448e6c2ba23532920c"
        },
        "date": 1782581995044,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 356.4296743075053,
            "unit": "ns",
            "range": "± 2.654285275938107"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 496.4018910725911,
            "unit": "ns",
            "range": "± 3.7612346167994994"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0016317994644244511,
            "unit": "ns",
            "range": "± 0.002826359580146832"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 114.55776145060857,
            "unit": "ns",
            "range": "± 1.387085974163986"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0038162656128406525,
            "unit": "ns",
            "range": "± 0.005795059915733007"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3290.002187093099,
            "unit": "ns",
            "range": "± 44.8591589485181"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3207.898770650228,
            "unit": "ns",
            "range": "± 21.807538345734105"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66ebbba890e0597f060db8970df845b7126c9b79",
          "message": "Merge pull request #139 from Chris-Wolfgang/feature/66-logdbcommand-core\n\nAdd LogDbCommand(DbCommand) core overloads (#66)",
          "timestamp": "2026-06-29T21:16:25-04:00",
          "tree_id": "eaf2ad462733c24e15fb71778fb63ffd8cc21a41",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/66ebbba890e0597f060db8970df845b7126c9b79"
        },
        "date": 1782782327358,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 397.4641450246175,
            "unit": "ns",
            "range": "± 5.4862121100694425"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 603.9086303710938,
            "unit": "ns",
            "range": "± 9.373534930529804"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0032913188139597573,
            "unit": "ns",
            "range": "± 0.004117804391206589"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 119.64937241872151,
            "unit": "ns",
            "range": "± 0.5722000905252596"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.005893714105089505,
            "unit": "ns",
            "range": "± 0.009820080819897499"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3394.521251678467,
            "unit": "ns",
            "range": "± 14.652784499000141"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3371.2649129231772,
            "unit": "ns",
            "range": "± 47.62641354298808"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eff04a70e2e4501d3f59ab7158a0353da9a8e0d6",
          "message": "Merge pull request #144 from Chris-Wolfgang/feature/66-ef6-companion-package\n\nAdd EntityFramework6 companion package (#66)",
          "timestamp": "2026-06-29T21:54:45-04:00",
          "tree_id": "45bf220629800d52d821443ff72284b33123915b",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/eff04a70e2e4501d3f59ab7158a0353da9a8e0d6"
        },
        "date": 1782784630277,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 318.5572196642558,
            "unit": "ns",
            "range": "± 0.8709735277266544"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 451.171391805013,
            "unit": "ns",
            "range": "± 3.9478320621481484"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 99.30735635757446,
            "unit": "ns",
            "range": "± 0.18953708564391464"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0008524972945451736,
            "unit": "ns",
            "range": "± 0.001476568627467251"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2626.714157104492,
            "unit": "ns",
            "range": "± 15.849884100001495"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2766.455046335856,
            "unit": "ns",
            "range": "± 56.38406128104131"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad652de429d56a302cac54d08b3e21b67a10b8a9",
          "message": "Merge pull request #148 from Chris-Wolfgang/chore/release-v0.2.0\n\nchore: release v0.2.0 (MINOR)",
          "timestamp": "2026-07-11T21:06:11-04:00",
          "tree_id": "154a9b442cd68da3d0bacae0fa33d820447185be",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/ad652de429d56a302cac54d08b3e21b67a10b8a9"
        },
        "date": 1783818484861,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 378.01774470011395,
            "unit": "ns",
            "range": "± 3.871914076607768"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 580.3050012588501,
            "unit": "ns",
            "range": "± 3.316498060160203"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 111.6205021540324,
            "unit": "ns",
            "range": "± 0.5552590212953594"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 2.182315415392319,
            "unit": "ns",
            "range": "± 0.002236261294612084"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3323.369041442871,
            "unit": "ns",
            "range": "± 13.002670619668844"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3319.399656931559,
            "unit": "ns",
            "range": "± 11.786671376180793"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43af6a178f3a9446ddb7f14c3c93bf1f7429d86b",
          "message": "Merge pull request #166 from Chris-Wolfgang/release/0.3.0-nonprotected\n\n0.3.0: Trim/AOT (#94) + maintenance docs + version bump (non-protected)",
          "timestamp": "2026-07-14T20:48:12-04:00",
          "tree_id": "ea6230e33efdfd9c8f4c7241dd3483eecd55bad5",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/43af6a178f3a9446ddb7f14c3c93bf1f7429d86b"
        },
        "date": 1784076634084,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 348.24335257212323,
            "unit": "ns",
            "range": "± 4.353644880305523"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 491.0420509974162,
            "unit": "ns",
            "range": "± 4.655838676988648"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0005734767764806747,
            "unit": "ns",
            "range": "± 0.0009932909138253491"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 110.29211346308391,
            "unit": "ns",
            "range": "± 1.1893787489236889"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.00008095862964789073,
            "unit": "ns",
            "range": "± 0.00014022445986129877"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3241.0740826924643,
            "unit": "ns",
            "range": "± 11.998071736190154"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3283.3917503356934,
            "unit": "ns",
            "range": "± 18.139511169180793"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e47e699e51990c242b2694840fc8818da9966452",
          "message": "Merge pull request #169 from Chris-Wolfgang/maint/inspectcode-noise-floor\n\nci(inspectcode): .DotSettings noise-floor + remove redundant usings (#136)",
          "timestamp": "2026-07-15T19:22:24-04:00",
          "tree_id": "875b13eb10ac699732ecbf848532be888458b3ac",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/e47e699e51990c242b2694840fc8818da9966452"
        },
        "date": 1784157867994,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 248.88143030802408,
            "unit": "ns",
            "range": "± 1.6784459975786297"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 346.5148623784383,
            "unit": "ns",
            "range": "± 1.7838670265199825"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.005593659356236458,
            "unit": "ns",
            "range": "± 0.008978847601137242"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 80.92288784186046,
            "unit": "ns",
            "range": "± 0.6105164127015656"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2015.7692540486653,
            "unit": "ns",
            "range": "± 13.338181315191754"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2132.038159688314,
            "unit": "ns",
            "range": "± 12.3738940279496"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd131c98ed351038bcdf653765a5b7f799ad3f4b",
          "message": "Merge pull request #172 from Chris-Wolfgang/dependabot/github_actions/github-actions-0404810b72\n\nchore(deps): bump the github-actions group with 6 updates",
          "timestamp": "2026-07-20T21:04:40-04:00",
          "tree_id": "0df30ccfd33825598901e3ef5b2b42c01855b6c4",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/dd131c98ed351038bcdf653765a5b7f799ad3f4b"
        },
        "date": 1784596023140,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 371.6432334582011,
            "unit": "ns",
            "range": "± 3.6713791200923462"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 550.1023003260294,
            "unit": "ns",
            "range": "± 1.140776307423025"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0018068868666887283,
            "unit": "ns",
            "range": "± 0.00312961985663381"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 121.35052975018819,
            "unit": "ns",
            "range": "± 0.6335672377516057"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.007039772346615791,
            "unit": "ns",
            "range": "± 0.007603616888373348"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3292.0860315958657,
            "unit": "ns",
            "range": "± 10.579427908696852"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3457.458881378174,
            "unit": "ns",
            "range": "± 9.349371250642088"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "553bc3575c60a7a59b79bca03ec50d04a6e52a1b",
          "message": "Merge pull request #183 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.Extensions.Logging.Data.Benchmarks/dotnet-dependencies-64c1ab65e6\n\nBump the dotnet-dependencies group with 10 updates",
          "timestamp": "2026-08-13T17:27:02-04:00",
          "tree_id": "03d65edac244151aa99bdc5d139bf79baaec5cf2",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/553bc3575c60a7a59b79bca03ec50d04a6e52a1b"
        },
        "date": 1786656572969,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 334.9205918312073,
            "unit": "ns",
            "range": "± 2.9804817476701726"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 460.64385143915814,
            "unit": "ns",
            "range": "± 2.3495559731971856"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.007577529797951381,
            "unit": "ns",
            "range": "± 0.004442180887559001"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 101.7145030895869,
            "unit": "ns",
            "range": "± 0.5184976391188931"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2689.0848375956216,
            "unit": "ns",
            "range": "± 14.95157552019273"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2723.6193606058755,
            "unit": "ns",
            "range": "± 19.530063626114593"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c824e8a52bb6d80a9dbe6a72df996c1d6dc634b3",
          "message": "Merge pull request #186 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.Extensions.Logging.Data.Benchmarks/dotnet-dependencies-24b2a8428f\n\nBump the dotnet-dependencies group with 7 updates",
          "timestamp": "2026-08-19T12:49:26-04:00",
          "tree_id": "ccc00017c3e412775d5aa178d04cf259acaf3066",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/c824e8a52bb6d80a9dbe6a72df996c1d6dc634b3"
        },
        "date": 1787158309275,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 253.99158970514932,
            "unit": "ns",
            "range": "± 5.2335205142656465"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 311.5782874425252,
            "unit": "ns",
            "range": "± 1.7651230953648"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.03679740118483702,
            "unit": "ns",
            "range": "± 0.06373496843863294"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 69.88951504230499,
            "unit": "ns",
            "range": "± 0.46175564828237287"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0017830319702625275,
            "unit": "ns",
            "range": "± 0.003088301964014337"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2126.0578536987305,
            "unit": "ns",
            "range": "± 154.93298071504066"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 1984.548407236735,
            "unit": "ns",
            "range": "± 34.83205899989077"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d2f89706065a6d9c6e9f446965dd57bc22a34e6",
          "message": "Merge pull request #187 from Chris-Wolfgang/chore/sha-pin-actions\n\nchore(security): SHA-pin every GitHub Action across all workflows (#184)",
          "timestamp": "2026-08-20T09:30:41-04:00",
          "tree_id": "1559144be22aa519c2f6a591629caf1a23d610f6",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/3d2f89706065a6d9c6e9f446965dd57bc22a34e6"
        },
        "date": 1787232795727,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 357.35158586502075,
            "unit": "ns",
            "range": "± 9.319593574195057"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 512.416737874349,
            "unit": "ns",
            "range": "± 9.67464578395153"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.00016995457311471304,
            "unit": "ns",
            "range": "± 0.00018093259399013022"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 113.2234270175298,
            "unit": "ns",
            "range": "± 0.18053747056750585"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0006483079244693121,
            "unit": "ns",
            "range": "± 0.0011229022641303745"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3298.253506978353,
            "unit": "ns",
            "range": "± 20.19809227929033"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3250.3370043436685,
            "unit": "ns",
            "range": "± 41.71803353783918"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8ba64f8140dbc767cbcee8291020142ab62b554",
          "message": "Merge pull request #190 from Chris-Wolfgang/feat/175-packagevalidation-baseline\n\nci(pack): enable PackageValidation with per-package baselines (#175)",
          "timestamp": "2026-08-20T21:44:26-04:00",
          "tree_id": "f9467a4632ffde428bdabe31e0603bce69db60e6",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/e8ba64f8140dbc767cbcee8291020142ab62b554"
        },
        "date": 1787276784691,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 342.3757418791453,
            "unit": "ns",
            "range": "± 2.4595955543563988"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 510.30022684733075,
            "unit": "ns",
            "range": "± 1.212221063219458"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 112.05737912654877,
            "unit": "ns",
            "range": "± 0.1970616956077962"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 2.1802190418044725,
            "unit": "ns",
            "range": "± 0.001144099680956515"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3228.119546254476,
            "unit": "ns",
            "range": "± 0.06597639187351406"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3179.3318621317544,
            "unit": "ns",
            "range": "± 4.124539115341487"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0b88210d77e259e81c19f38a5d947562aae3a97",
          "message": "Merge pull request #194 from Chris-Wolfgang/release/v0.3.1\n\nrelease: v0.3.1 (Data 0.3.0 -> 0.3.1, EF6 0.2.0 -> 0.2.1)",
          "timestamp": "2026-08-21T08:55:19-04:00",
          "tree_id": "cab633385ccecf6fdae3636ae57c8dcbef789f51",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/d0b88210d77e259e81c19f38a5d947562aae3a97"
        },
        "date": 1787317038820,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 350.88110399246216,
            "unit": "ns",
            "range": "± 3.2789397876539983"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 496.79209391276044,
            "unit": "ns",
            "range": "± 1.1267886772918811"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 119.81179618835449,
            "unit": "ns",
            "range": "± 0.6924317022334846"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 2.204841191569964,
            "unit": "ns",
            "range": "± 0.03451957412731469"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3168.509137471517,
            "unit": "ns",
            "range": "± 11.211478407513756"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3244.7626419067383,
            "unit": "ns",
            "range": "± 2.7853886643072494"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae1f4b5b0f780288e7fe33c30d7cb798400bdc92",
          "message": "Merge pull request #195 from Chris-Wolfgang/chore/post-v0.3.1-baseline-bump\n\nchore(pack): bump PackageValidationBaselineVersion to just-shipped v0.3.1",
          "timestamp": "2026-08-23T18:11:05-04:00",
          "tree_id": "bb8b49d122c2fcd6743a2b1ace028d278c9976e2",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/ae1f4b5b0f780288e7fe33c30d7cb798400bdc92"
        },
        "date": 1787523216325,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 340.0099983215332,
            "unit": "ns",
            "range": "± 3.6722264307650936"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 484.6859490076701,
            "unit": "ns",
            "range": "± 3.870560376706199"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0016914606094360352,
            "unit": "ns",
            "range": "± 0.0020664574670042272"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 104.77097549041112,
            "unit": "ns",
            "range": "± 0.5349260495888369"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2789.984962463379,
            "unit": "ns",
            "range": "± 2.8919186437803996"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2807.905085245768,
            "unit": "ns",
            "range": "± 8.15392555931515"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b441dbd35dce91c5aafc8eb3a36a421a936d7520",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#210)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n4 already exact, 60 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T22:25:18-04:00",
          "tree_id": "4dea4ccbff8b9759e1a90cbd857a468f70430969",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/b441dbd35dce91c5aafc8eb3a36a421a936d7520"
        },
        "date": 1789612058813,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 379.61079120635986,
            "unit": "ns",
            "range": "± 7.421132044216483"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 580.8444776535034,
            "unit": "ns",
            "range": "± 3.0496470781220824"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 120.00661540031433,
            "unit": "ns",
            "range": "± 0.8673095126445913"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0026352424174547195,
            "unit": "ns",
            "range": "± 0.0026020324315912694"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3329.5409393310547,
            "unit": "ns",
            "range": "± 14.953287588638936"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3390.0175704956055,
            "unit": "ns",
            "range": "± 12.354472362851915"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71661d477761a32a5f8c33fd7f51c845c77931de",
          "message": "Bump the dotnet-dependencies group with 6 updates (#203)\n\nBumps Meziantou.Analyzer from 3.0.195 to 3.0.257\nBumps Microsoft.Data.Sqlite from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.34.0.3385\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.257\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.Sqlite\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.34.0.3385\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-16T22:38:29-04:00",
          "tree_id": "6825039a87246a8667b0fb65c9f5a4d3bc396555",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/71661d477761a32a5f8c33fd7f51c845c77931de"
        },
        "date": 1789612833017,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 259.1573241551717,
            "unit": "ns",
            "range": "± 3.707538953815643"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 388.3918080329895,
            "unit": "ns",
            "range": "± 7.32986439652326"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0048889002452294035,
            "unit": "ns",
            "range": "± 0.00846782361787327"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 78.760311404864,
            "unit": "ns",
            "range": "± 0.674557595831665"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.00014496905108292898,
            "unit": "ns",
            "range": "± 0.00025109376200068095"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2071.5464413960776,
            "unit": "ns",
            "range": "± 15.661932674707172"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2105.9689407348633,
            "unit": "ns",
            "range": "± 13.68307604975831"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdfb777d84a9b883064de4cbdc3fcd7bc15d2404",
          "message": "build(deps): bump the github-actions group with 4 updates (#242)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-21T10:34:28-04:00",
          "tree_id": "256747ae57be550f519137bb76c2b9ed8b4c8c5b",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/bdfb777d84a9b883064de4cbdc3fcd7bc15d2404"
        },
        "date": 1790001417674,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 374.3360021909078,
            "unit": "ns",
            "range": "± 1.1534003415843241"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 577.1063483556112,
            "unit": "ns",
            "range": "± 6.269125071469379"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.00006331813832124074,
            "unit": "ns",
            "range": "± 0.00010967023261306291"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 122.50653298695882,
            "unit": "ns",
            "range": "± 0.02734535016527769"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.00006502618392308553,
            "unit": "ns",
            "range": "± 0.00011262865437710264"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3304.498016357422,
            "unit": "ns",
            "range": "± 1.1573542544328284"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3456.9390258789062,
            "unit": "ns",
            "range": "± 14.551368997881589"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd969612ae8d217f7212f15c7e6ca94bbf9de5dd",
          "message": "chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#256)\n\n* test: assign fake-DbCommand/DbConnection members after construction in using declarations\n\nInspectCode UsingStatementResourceInitialization flags object initializers on a\nusing-declared resource: if a setter throws, the half-built object is never disposed.\nConstruct first, then set the members, so the using owns the instance before any\nsetter runs. Fixes code-scanning alerts #315, #316, #317.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects)\n\nRemove ImplicitUsings (net10.0-only in the main src project; all TFMs in\nthe Unit and Integration test projects) and the <Using Include=\"Xunit\" />\nglobal items from the multi-TFM projects, and add the explicit using\ndirectives each file needs. Usings-only change; no behaviour or API change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T14:59:09-04:00",
          "tree_id": "944151a0b4aa282bde1fd94888f7d71f54f13168",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/dd969612ae8d217f7212f15c7e6ca94bbf9de5dd"
        },
        "date": 1791831667318,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 257.16871404647827,
            "unit": "ns",
            "range": "± 0.41502262990713423"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 377.1106360753377,
            "unit": "ns",
            "range": "± 1.7323121444406135"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.00010195809106032054,
            "unit": "ns",
            "range": "± 0.0001765965939592093"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 79.88409767548244,
            "unit": "ns",
            "range": "± 1.975012265165"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 1.9225124046206474,
            "unit": "ns",
            "range": "± 0.01495013337636651"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2172.4052937825522,
            "unit": "ns",
            "range": "± 1.520100428474705"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2211.277816772461,
            "unit": "ns",
            "range": "± 10.544634478344365"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a8ac2ca15d848df6093733533888301748e9dba",
          "message": "build(deps): override semgrep's OpenTelemetry pins to 1.45.1 (GHSA-xcq7-p3pf-p88h) (#315)\n\nsemgrep pins the OpenTelemetry 1.37.0 / 0.58b0 family (~=1.37.0, still so\nin 1.182.1); opentelemetry-api <= 1.45.0 is affected by GHSA-xcq7-p3pf-p88h\n(fixed in 1.45.1). opentelemetry-sdk pins the api exactly, so the family is\nadded to semgrep.overrides.txt and moves together: 1.37.0 -> 1.45.1 and\n0.58b0 -> 0.66b1. Two exporter helper packages come in; importlib-metadata\ndrops out.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:27:05-05:00",
          "tree_id": "c1c237ce06894a0c8562058c84444fb6b68c048e",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/3a8ac2ca15d848df6093733533888301748e9dba"
        },
        "date": 1793644158363,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 173.56371720631918,
            "unit": "ns",
            "range": "± 7.120709057760247"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 247.54128726323447,
            "unit": "ns",
            "range": "± 4.909246698138518"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0168186550339063,
            "unit": "ns",
            "range": "± 0.029130765033699775"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 54.11766000588735,
            "unit": "ns",
            "range": "± 1.1071150231166609"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 1539.3993949890137,
            "unit": "ns",
            "range": "± 34.191872424221856"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 1482.4121284484863,
            "unit": "ns",
            "range": "± 9.21466483029908"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fc1d2fcddab597c5b1ac4ce98f0ccd9ffe83d7b",
          "message": "build(deps): pin Microsoft.Extensions.Logging 10.0.14 in the benchmarks (supersedes #356, rest) (#357)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T16:40:35-05:00",
          "tree_id": "3213d5aca42ca34c1e87f54439c91e9b54f96bbc",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/6fc1d2fcddab597c5b1ac4ce98f0ccd9ffe83d7b"
        },
        "date": 1793656226287,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 368.2722423871358,
            "unit": "ns",
            "range": "± 2.8367487467484707"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 561.3013591766357,
            "unit": "ns",
            "range": "± 3.391508087503219"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0014529408266146977,
            "unit": "ns",
            "range": "± 0.0025165673320877795"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 114.33863703409831,
            "unit": "ns",
            "range": "± 1.7988113700174373"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 2.1842095690468946,
            "unit": "ns",
            "range": "± 0.002237089924700885"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3304.806569417318,
            "unit": "ns",
            "range": "± 19.358283677009254"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3302.9698600769043,
            "unit": "ns",
            "range": "± 25.792995148304417"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce649ed1a9f250c22778f0f4d5beb3f9e9dc1e5e",
          "message": "chore: move released API entries to PublicAPI.Shipped.txt (#296)\n\nLogCommandText / LogDbCommand shipped in 0.2.0 and AddLoggingInterceptors\nshipped in EF6 0.2.0, but both projects still listed them as unshipped.\nMove every entry to Shipped.txt so Unshipped.txt holds only new surface.\n\nCloses #288\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T20:44:38-05:00",
          "tree_id": "e73071396c3374236afda54fc71642dc858e69f1",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/ce649ed1a9f250c22778f0f4d5beb3f9e9dc1e5e"
        },
        "date": 1794103240233,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 250.16200749079385,
            "unit": "ns",
            "range": "± 3.526514860236992"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 361.6085271835327,
            "unit": "ns",
            "range": "± 9.431393333643449"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0012066507091124852,
            "unit": "ns",
            "range": "± 0.0017905222253773066"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 84.0046591758728,
            "unit": "ns",
            "range": "± 0.5051808747706082"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0001548329989115397,
            "unit": "ns",
            "range": "± 0.00023897984492356327"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2111.7917760213218,
            "unit": "ns",
            "range": "± 26.64887835202433"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2109.0473976135254,
            "unit": "ns",
            "range": "± 42.94260150091872"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f05eb507c473bf75ea95d0ad1a62fab41ce9b07",
          "message": "build(deps): Bump the github-actions group with 4 updates (#363)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-11T09:02:44-05:00",
          "tree_id": "096d77f0bcae19b0556d8c4fc3862931e490c088",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/8f05eb507c473bf75ea95d0ad1a62fab41ce9b07"
        },
        "date": 1794405889067,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 281.574697971344,
            "unit": "ns",
            "range": "± 8.096717429544196"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 376.39304002126056,
            "unit": "ns",
            "range": "± 6.278591338657371"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 87.30151915550232,
            "unit": "ns",
            "range": "± 0.8403815372022247"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2442.8141428629556,
            "unit": "ns",
            "range": "± 21.235010668698596"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2494.165682474772,
            "unit": "ns",
            "range": "± 37.28984243208359"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc96da9a4aab30d3e87862a4acce19322a98a437",
          "message": "chore(pack): stop requiring licence acceptance for the MIT package (#334)\n\nPackageRequireLicenseAcceptance=True makes Visual Studio show an\naccept-licence prompt on install. MIT does not require acceptance, so the\nprompt is only friction.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T10:19:34-05:00",
          "tree_id": "85830a9182f2d3ca869f7f44d86673baf7b2ff94",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/fc96da9a4aab30d3e87862a4acce19322a98a437"
        },
        "date": 1794498748489,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 187.8644355138143,
            "unit": "ns",
            "range": "± 10.395747204543557"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 252.33970109621683,
            "unit": "ns",
            "range": "± 9.073410025885263"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.002151204893986384,
            "unit": "ns",
            "range": "± 0.003725996173875238"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 57.51288060347239,
            "unit": "ns",
            "range": "± 0.6656306543658019"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 1721.3093026479085,
            "unit": "ns",
            "range": "± 18.418471819688026"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 1676.4453430175781,
            "unit": "ns",
            "range": "± 24.03730277546563"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "395c0fcf2e525691e1c16874f343411e711959c6",
          "message": "build: mark the core package IsAotCompatible and IsTrimmable on net10.0 (#304)\n\nTurns on the trim and Native AOT analyzers for the library itself (the\nAotSmoke publish only covered the call sites it exercises) and stamps\nthe assembly as trimmable. Builds with 0 warnings: the reflection-based\nanonymous-object overloads already carry [RequiresUnreferencedCode].\n\nCloses #207\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T17:25:26-05:00",
          "tree_id": "3a5fda30711f872c942548085fa5011062e85686",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/395c0fcf2e525691e1c16874f343411e711959c6"
        },
        "date": 1794522494779,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 246.9344360033671,
            "unit": "ns",
            "range": "± 1.511286253083853"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 210.98899745941162,
            "unit": "ns",
            "range": "± 3.0641440359895262"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 360.46008618672687,
            "unit": "ns",
            "range": "± 1.72512715261143"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 301.6462237040202,
            "unit": "ns",
            "range": "± 3.221026153201119"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 379.41986576716107,
            "unit": "ns",
            "range": "± 3.0297681103844885"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.007655382777253787,
            "unit": "ns",
            "range": "± 0.012260154742446759"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 80.78649993737538,
            "unit": "ns",
            "range": "± 0.8670366884157841"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2195.636660257975,
            "unit": "ns",
            "range": "± 6.407857325999952"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2211.7194213867188,
            "unit": "ns",
            "range": "± 4.334821728274503"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "921c0b98292534fd8c4cafeaab1ffbcd2a97d4ed",
          "message": "test: share the test doubles with the EF6 suite, add missing cases, mutation-test EF6 (#292) (#317)\n\n* test: share the test doubles with the EF6 suite, add missing cases, mutation-test EF6\n\nPart of #292:\n- EF6 tests compile Tests.Unit's TestHelpers (and their two contract test\n  classes) via linked <Compile> items instead of carrying drifting copies.\n  A new FakeDbConnection contract test pins every settable member, so the\n  linked double stays at 100% in the EF6 assembly too.\n- New LogDbCommand tests: a repeated parameter name logs the last value;\n  a null entry in excludedParameterNames is skipped.\n- tests/...EntityFramework6.Tests.Unit/stryker-config.json, which\n  stryker.yaml already discovers (tests/**/stryker-config.json).\n- docs/adr/0004 records the netstandard2.0 build-only decision (Proposed).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: rename 82 test methods to the MethodUnderTest_when_condition_expected_result pattern (#292) (#330)\n\nEvery [Fact]/[Theory] method that lacked the `_when_` segment now names its\ncondition, chosen per test from what the test arranges (for example\n`Closing_logs_nothing` -> `Closing_when_called_logs_nothing`,\n`LogDbCommand_with_null_command_text_logs_empty_string` ->\n`LogDbCommand_when_command_text_is_null_logs_empty_string`). The one comment\nthat named a test (`DocExample_compiles`) follows the rename. Names only; no\ntest body, attribute or assertion changes. All 108 test methods across the\nfive test projects now follow the pattern.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(pr): raise CODECOV_TEST_MINIMUM to the template's 100 (#301)\n\nEvery test assembly, Tests.Integration included, now measures 100% line\ncoverage locally, so the repository floor of 91 is no longer needed.\n\nCloses #244\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci(pr): raise CODECOV_MINIMUM to the fleet's 95 (#302)\n\nProduction assemblies measure 97% (Wolfgang.Extensions.Logging.Data)\nand 100% (EntityFramework6) locally, above the fleet policy of 95.\n\nRefs #262\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci(pr): document why Stage 3 (macOS) skips integration test projects (#299)\n\nThe Stage 3 skip had no explanation and its notice still said the\nprojects run \"in a separate workflow\". Since #199 was filed, Stage 1\n(Linux) runs and coverage-gates every integration project and Stage 2\n(Windows) documents its skip; say the same on Stage 3.\n\nCloses #199\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci(pr): gates that could not run fail instead of reporting success (#325)\n\n#263, the parts not already on main (Stage 1 had its ledger, the\ntests-ran-but-no-coverage failure and the integration-project fix):\n- InspectCode gate: set -euo pipefail; fail when inspect.sarif is missing\n  or empty, when jq is absent, or when the count is not a number (from\n  repo-template's pr.yaml).\n- Stage 2 (Windows): record the assemblies that ran a coverage-collecting\n  TFM; fail when they produced no coverage files; new step requires a\n  coverage row for each (from repo-template's pr.yaml).\n- Stage 3 (macOS): same ledger; report generation and the gate fail\n  instead of skipping when tests ran but produced no coverage; the gate\n  requires a row per assembly that ran (exact-name match).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): canonical AOT smoke workflow replaces the pr.yaml job (#258, protected) (#331)\n\n* ci(aot): canonical AOT smoke workflow replaces the pr.yaml job\n\nAdds .github/workflows/aot-smoke.yaml, the fleet-canonical Native AOT smoke\n(job name \"AOT smoke (linux-x64)\", no paths filter, workflow_call for the\nrelease gate), with this repo's SMOKE_PROJECT and LIBRARY_NAMESPACE.\n\nRemoves the \"Native AOT smoke\" job from pr.yaml so the smoke does not run\ntwice. No other pr.yaml job needs it or reads its outputs, and it is not a\nrequired status check in the main ruleset.\n\nRefs #258\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(aot): strip the csproj suffix before the namespace match\n\nSyncs aot-smoke.yaml with the fixed canonical file. MSBuild appends\n\" [<path>.csproj]\" to every warning line, and the smoke project's path\ncontains the library namespace, so every IL warning matched the\nnamespace grep. The suffix is now stripped with sed first. The header\ncomment now says there is no push trigger: run the workflow once on main\nwith workflow_dispatch before making the check required.\n\nRefs #258\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(release): gate NuGet publish on the AOT smoke (#332)\n\nCalls the canonical aot-smoke.yaml from release.yaml (job aot-smoke,\nneeds validate-release, contents: read) and adds it to publish-nuget's\nneeds, so a release whose tagged commit fails the Native AOT smoke is not\npublished.\n\nRefs #258\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(release): generate the third-party notices before packing (#324)\n\n#198: license-audit.yaml, the licence allow-list, scripts/third-party-\nnotices.ps1 and the Directory.Build.props pack item are already on main,\nbut release.yaml never ran the script, so obj/THIRD-PARTY-NOTICES.md never\nexisted at pack time and the packages shipped without notices. Run it\nbetween \"Restore and build\" and \"Pack NuGet packages\", as repo-template's\nrelease.yaml does.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(scorecard): move the SARIF filter out of the publishing job (#300)\n\nscorecard.dev rejects publish_results from a job that has any run: step,\nand the analysis job ran the suppressed-findings filter after Scorecard,\nso every publish since 2026-08-20 was refused while the run stayed\ngreen. The analysis job now has only uses: steps and hands results.sarif\nto a new upload job that runs the unchanged filter and upload-sarif.\nMatches Log-Compressor#297; this repo's own action pins are kept.\n\nCloses #272\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs: describe this repository and the OIDC release pipeline (#323)\n\n#291:\n- RELEASE-WORKFLOW-SETUP.md: the one-time setup is registering the NuGet\n  trusted publisher (release.yaml uses NuGet/login + id-token), not a\n  NUGET_API_KEY secret; troubleshooting and the job diagram follow; the\n  ruleset script is Fix-BranchRuleset.ps1.\n- DISASTER-RECOVERY.md: contain/recover via the trusted-publisher policy.\n- .github/copilot-instructions.md: replaced the unedited repo-template\n  text with a short description of this repository.\n- DocFX: getting-started/introduction filled from the README (no template\n  placeholders), package name fixed on the API index, ILogger<T> escaped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: list every public method in README and fix CHANGELOG drift (#297)\n\n- README feature table lists all 12 LogCommandText / LogDbCommand\n  overloads, the intro names what ships, the Quick Start uses\n  Microsoft.Data.SqlClient, and the prerequisites name the runtimes the\n  test matrix needs.\n- CHANGELOG: 0.2.0 is dated 2026-07-12 (the v0.2.0 tag date) and the\n  empty [Unreleased] subsections are gone; changelog.ps1 assemble writes\n  that section from fragments.\n\nCloses #290\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci: move the eight CI-only changes out of this PR\n\nNative stack 371 squash-merged into this branch instead of main, so this PR\ncarried eight protected-only workflow changes (#301, #302, #299, #325, #331,\n#332, #324, #300) next to test and docs changes, and the Protected Files Guard\nfailed it as mixed. Their workflow files return to the base versions here; the\neight changes are re-raised as protected-only PRs stacked above #373. The test\nand docs changes from #330, #323 and #297 stay.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T08:28:03-05:00",
          "tree_id": "634ba601f3e251ed96f9c0de36fdec4aa17f60da",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/921c0b98292534fd8c4cafeaab1ffbcd2a97d4ed"
        },
        "date": 1794576641492,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 204.89525636037192,
            "unit": "ns",
            "range": "± 3.2615383774652935"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 162.38849580287933,
            "unit": "ns",
            "range": "± 3.8780213229460205"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 257.90726947784424,
            "unit": "ns",
            "range": "± 2.6180283696377895"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 234.03449622790018,
            "unit": "ns",
            "range": "± 8.777877229413257"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 273.2486958503723,
            "unit": "ns",
            "range": "± 4.291199179484896"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.045972490683197975,
            "unit": "ns",
            "range": "± 0.004456280327660718"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 59.551820278167725,
            "unit": "ns",
            "range": "± 1.8906733045299648"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.011285819113254547,
            "unit": "ns",
            "range": "± 0.01954761210918881"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 1684.7659587860107,
            "unit": "ns",
            "range": "± 26.818411598431556"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 1727.2148342132568,
            "unit": "ns",
            "range": "± 10.482536189476734"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4fbb215505615484bf6e1d7ad5a6f4e0398ed401",
          "message": "fix: use a file-scoped namespace in the TrimAnnotations polyfill so CheckNamespace stays suppressed on Linux (#240) (#388)\n\n* fix: use a file-scoped namespace in the TrimAnnotations polyfill (#240)\n\nInspectCode on the Linux CI runner still reports CheckNamespace (alert 78) on\nthe block-scoped `namespace System.Diagnostics.CodeAnalysis` even with the\n`// ReSharper disable once CheckNamespace` comment above it; Windows\nInspectCode (2026.2.3.1 and the pinned 2026.2.4.1) honours the comment.\nThe same comment on a file-scoped namespace inside `#if !NET5_0_OR_GREATER`\nleaves no open alert in ETL-Abstractions (IsExternalInit.cs), and the\nrepo's style is file-scoped namespaces, so convert the polyfill to that form.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: add the changelog fragment for #240\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T08:48:22-05:00",
          "tree_id": "aa5c47c8a7dd7302e80fd6cb2d607920a0c08fd0",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/4fbb215505615484bf6e1d7ad5a6f4e0398ed401"
        },
        "date": 1794664340407,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 154.20097589492798,
            "unit": "ns",
            "range": "± 1.1105065154947733"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 138.06773408253989,
            "unit": "ns",
            "range": "± 3.064724825532146"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 241.16393518447876,
            "unit": "ns",
            "range": "± 0.989462516717055"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 194.7739711602529,
            "unit": "ns",
            "range": "± 5.045847057235072"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 237.56755606333414,
            "unit": "ns",
            "range": "± 7.299283593684628"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 52.79323369264603,
            "unit": "ns",
            "range": "± 1.6076889003901322"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.00011203313867251079,
            "unit": "ns",
            "range": "± 0.0001940470883121983"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 1515.4061489105225,
            "unit": "ns",
            "range": "± 16.44145852002844"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 1566.6195646921794,
            "unit": "ns",
            "range": "± 27.125203383563157"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1e0e1b4812f5468083d7eef0335b9d8ce1d5934",
          "message": "Bump CsCheck and 11 others (#397)\n\n* Bump CsCheck and 11 others\n\nBumps CsCheck from 4.9.1 to 5.0.1\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.340\nBumps Microsoft.CodeAnalysis.CSharp to 5.12.0\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps Microsoft.Data.Sqlite to 10.0.15, 11.0.0\nBumps Microsoft.Extensions.Logging from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\n\n---\nupdated-dependencies:\n- dependency-name: CsCheck\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.340\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.Sqlite\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.Sqlite\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.Sqlite\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* test: use Gen.OneOf for constants (CsCheck 5 removed OneOfConst)\n\nCsCheck 5.0 dropped Gen.OneOfConst; Gen.OneOf<T>(params T[] constants) is\nthe same generator. The fuzz project failed to compile on this bump.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T16:54:14-05:00",
          "tree_id": "73235f4ea11363105968f64cc1236bbbc662b219",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/c1e0e1b4812f5468083d7eef0335b9d8ce1d5934"
        },
        "date": 1794693420916,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 308.5998224417369,
            "unit": "ns",
            "range": "± 1.0591032358685737"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 312.70458364486694,
            "unit": "ns",
            "range": "± 6.113381444412207"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 486.7860641479492,
            "unit": "ns",
            "range": "± 5.0983257121255185"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 392.40911865234375,
            "unit": "ns",
            "range": "± 2.5064180192363468"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 582.6394379933676,
            "unit": "ns",
            "range": "± 2.409746253931274"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.002136530354619026,
            "unit": "ns",
            "range": "± 0.003700579126113304"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 116.11443181832631,
            "unit": "ns",
            "range": "± 2.9011706772322947"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3224.5955085754395,
            "unit": "ns",
            "range": "± 26.814223679017495"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3240.3009885152183,
            "unit": "ns",
            "range": "± 29.968845026105267"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49161ec41eaa7a9e80eadfa1723ec02ae7d5d147",
          "message": "fix(ef6): drop the unused default values from the three-argument AddLoggingInterceptors overload (#412)\n\nThe (logger), (logger, level) and (logger, excludedParameterNames) overloads\ncover every call that omits an argument, so the defaults never applied\n(InspectCode S3427, code-scanning alerts 342-344).\n\nCloses #383\nCloses #384\nCloses #385\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T18:49:21-05:00",
          "tree_id": "cd01ba52c495dec19c5723a30f63ea78be7203b9",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/49161ec41eaa7a9e80eadfa1723ec02ae7d5d147"
        },
        "date": 1795218721091,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 242.85940583546957,
            "unit": "ns",
            "range": "± 1.8047262348984132"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 213.07615296045938,
            "unit": "ns",
            "range": "± 3.8051418138305406"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 360.2645918528239,
            "unit": "ns",
            "range": "± 1.4238761629916932"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 298.95128361384076,
            "unit": "ns",
            "range": "± 2.368962197502951"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 386.95271825790405,
            "unit": "ns",
            "range": "± 1.720090301721143"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 73.69660723209381,
            "unit": "ns",
            "range": "± 0.3259191828178614"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2231.2319869995117,
            "unit": "ns",
            "range": "± 19.03685425534074"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2219.108111063639,
            "unit": "ns",
            "range": "± 7.950160690547904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "685e0b39ac56a3ad642caf7f9597ff66a8391358",
          "message": "test: mark the two equivalent Stryker mutants in DbConnectionLoggerExtensions (#255) (#403)\n\n- TryGetServerVersion's catch block: removing it makes the method fall through to\n  Stryker's injected `return default;`, the same null. `// Stryker disable once Block`.\n- RedactConnectionString's `?? string.Empty`: DbConnectionStringBuilder.ConnectionString\n  never returns null, but the net462 / netstandard2.0 reference assemblies annotate it as\n  nullable (CS8603 without the fallback), so the fallback stays. `// Stryker disable once String`.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T08:50:28-05:00",
          "tree_id": "6f983bcd24db9ca60850edb0fc52dc45b882753f",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/685e0b39ac56a3ad642caf7f9597ff66a8391358"
        },
        "date": 1795269231441,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 302.971683661143,
            "unit": "ns",
            "range": "± 2.2205436271492434"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 264.5928729375203,
            "unit": "ns",
            "range": "± 4.565017062112107"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 458.6857393582662,
            "unit": "ns",
            "range": "± 27.57269333035042"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 369.49938408533734,
            "unit": "ns",
            "range": "± 2.7677246448009973"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 463.87985293070477,
            "unit": "ns",
            "range": "± 3.415675140336012"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.00034849221507708233,
            "unit": "ns",
            "range": "± 0.00023148603419314147"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 101.1550990541776,
            "unit": "ns",
            "range": "± 1.0029478977498987"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0025670851270357766,
            "unit": "ns",
            "range": "± 0.002236538547387062"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2706.6414273579917,
            "unit": "ns",
            "range": "± 8.478140563309513"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2741.9490648905435,
            "unit": "ns",
            "range": "± 11.256235902601032"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "520ad6c6c5eeb720c7851f6e539a7237d2a5d836",
          "message": "test(aot): run the unit suite as a Native AOT xUnit v3 binary (Tests.Aot) (#421)\n\nStep 2 of the approved Tests.Aot conversion plan (2026-11-20, group 3).\nLinks the Tests.Unit sources except the two files that exercise the\n[RequiresUnreferencedCode] anonymous-object overloads (ADR-0003).\n\nRefs Chris-Wolfgang/IEquatable-Extensions#158\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T20:22:27-05:00",
          "tree_id": "c9a72f16f5f4abc353aa4717bc55fd3e3ed90e79",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/520ad6c6c5eeb720c7851f6e539a7237d2a5d836"
        },
        "date": 1795829452084,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 246.43160009384155,
            "unit": "ns",
            "range": "± 3.8906139434710956"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 196.07648166020712,
            "unit": "ns",
            "range": "± 1.0458866001103768"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 360.6385742823283,
            "unit": "ns",
            "range": "± 13.946262830108251"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 286.4852083524068,
            "unit": "ns",
            "range": "± 2.068377801359336"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 361.96490081151325,
            "unit": "ns",
            "range": "± 3.95012736277774"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.002769459659854571,
            "unit": "ns",
            "range": "± 0.002249973988440794"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 77.95161672433217,
            "unit": "ns",
            "range": "± 0.5290516302934248"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2124.1633631388345,
            "unit": "ns",
            "range": "± 14.887784068573781"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2106.2199427286782,
            "unit": "ns",
            "range": "± 8.74291999309593"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c921c1fba078450661395841572736e5cbcfd58",
          "message": "build(scripts): build-pr.ps1 Stage 2 runs net11.0 tests too (#366, 4/4) (#437)\n\nThe local mirror of pr.yaml Stage 2 picks test TFMs from an explicit\nalternation that stopped at 10\\.0, so net11.0 tests were silently skipped\nby the local gate. It gains 11\\.0, as in repo-template.\n\nCloses #366\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T10:22:18-05:00",
          "tree_id": "6f8e65cba225e0b39a3aa9b32376ab000bdfbe08",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/1c921c1fba078450661395841572736e5cbcfd58"
        },
        "date": 1795879517291,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 349.08515946070355,
            "unit": "ns",
            "range": "± 4.285849391860007"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 317.10982116063434,
            "unit": "ns",
            "range": "± 6.501939921319912"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 472.6672175725301,
            "unit": "ns",
            "range": "± 2.4057147963796157"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 407.208358446757,
            "unit": "ns",
            "range": "± 2.509155511472952"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 516.2897170384725,
            "unit": "ns",
            "range": "± 15.145072324196118"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.046556916708747544,
            "unit": "ns",
            "range": "± 0.07651193563838121"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 123.97131780783336,
            "unit": "ns",
            "range": "± 2.886097942222629"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0044638241330782575,
            "unit": "ns",
            "range": "± 0.003868405256321235"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3311.9534619649253,
            "unit": "ns",
            "range": "± 31.42641392633109"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3283.06573232015,
            "unit": "ns",
            "range": "± 23.314745351071092"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d9609fef3dd5563bb43b14e3726d4a2405ec2af",
          "message": "test(docs): split paths on a separator-array field (InspectCode S3220) (#454)\n\nIsUnderBuildOutput passed the two separator chars as params arguments,\nwhich resolves ambiguously between String.Split's params overloads\n(S3220). An inline array trips S3878 instead, so the separators move to a\nstatic readonly field. Clears code-scanning alert 275.\n\nCloses #447\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T13:42:50-05:00",
          "tree_id": "9463f86424146aa1a9f0270edf73ab30960974a6",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/3d9609fef3dd5563bb43b14e3726d4a2405ec2af"
        },
        "date": 1796409949617,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 280.92618290583295,
            "unit": "ns",
            "range": "± 8.537644906839665"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 207.9174598058065,
            "unit": "ns",
            "range": "± 1.1846215196281218"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 359.87957461675006,
            "unit": "ns",
            "range": "± 3.417771612041344"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 298.19551134109497,
            "unit": "ns",
            "range": "± 1.1022689716111036"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 374.97093375523883,
            "unit": "ns",
            "range": "± 4.411559235141813"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0016711770246426265,
            "unit": "ns",
            "range": "± 0.0019398464766275116"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 79.20464464028676,
            "unit": "ns",
            "range": "± 2.091348031865452"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.002293365697065989,
            "unit": "ns",
            "range": "± 0.003972225907653908"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2210.163505554199,
            "unit": "ns",
            "range": "± 124.67413060162852"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2217.121196746826,
            "unit": "ns",
            "range": "± 36.944842369682924"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25fcf3527dfc758e1ae4b495b1746ce184c9abb5",
          "message": "fix: redact every secret connection-string key, not only Password/Pwd (#457) (#469)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T22:25:26-05:00",
          "tree_id": "77033925f5b14cfbe50f3d3f347b51c2aa2a4d34",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/25fcf3527dfc758e1ae4b495b1746ce184c9abb5"
        },
        "date": 1796527823163,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 330.8189202944438,
            "unit": "ns",
            "range": "± 0.9055538392383039"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 251.3648624420166,
            "unit": "ns",
            "range": "± 0.32070263933815013"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 415.8164710998535,
            "unit": "ns",
            "range": "± 2.093849633541929"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 337.7685523033142,
            "unit": "ns",
            "range": "± 1.37794955351777"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 451.31390142440796,
            "unit": "ns",
            "range": "± 2.6388809007953684"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.00022001440326372781,
            "unit": "ns",
            "range": "± 0.00021088422242680077"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 96.78725498914719,
            "unit": "ns",
            "range": "± 0.0760589103200193"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0010443975528081257,
            "unit": "ns",
            "range": "± 0.0005369067052667365"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2713.3067893981934,
            "unit": "ns",
            "range": "± 9.737876587517153"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2707.288433074951,
            "unit": "ns",
            "range": "± 4.212207395689763"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "09ac86529d448756f28fa94824ae460e55ec3dc4",
          "message": "test: kill the argument-guard mutants left in the LogCommandText overloads (#483)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T21:13:27-05:00",
          "tree_id": "5a408a352c8bbe7667f3f46fb2205d4a0de51b0f",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/09ac86529d448756f28fa94824ae460e55ec3dc4"
        },
        "date": 1796609791446,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 270.9586181640625,
            "unit": "ns",
            "range": "± 2.591300723764093"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 202.2126433054606,
            "unit": "ns",
            "range": "± 1.2859050795653109"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 356.0485364596049,
            "unit": "ns",
            "range": "± 2.2399901183961703"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 282.51899576187134,
            "unit": "ns",
            "range": "± 3.3755966340194936"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 350.300174554189,
            "unit": "ns",
            "range": "± 4.70110570669476"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.006766647100448608,
            "unit": "ns",
            "range": "± 0.008479320731271823"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0.0021740918358167014,
            "unit": "ns",
            "range": "± 0.00319745581788956"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0005216846863428751,
            "unit": "ns",
            "range": "± 0.0004580330831151066"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2383.945100148519,
            "unit": "ns",
            "range": "± 13.28372670902325"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2372.907413482666,
            "unit": "ns",
            "range": "± 20.594603619187225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8cf4a12f1230abcc6e234b6f4d0399e28b7b039",
          "message": "ci: fix the benchmark-action pin comment version (#464) (#481)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T21:34:12-05:00",
          "tree_id": "95ce8ec3bd18e0672093339f8c5bac7ee94a2c1e",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/c8cf4a12f1230abcc6e234b6f4d0399e28b7b039"
        },
        "date": 1796611045984,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 404.0259812672933,
            "unit": "ns",
            "range": "± 4.801375738283799"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 287.8843179543813,
            "unit": "ns",
            "range": "± 1.217772499604811"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 487.44743728637695,
            "unit": "ns",
            "range": "± 11.650178560745134"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 403.4409206708272,
            "unit": "ns",
            "range": "± 4.740837751751995"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 508.6556514104207,
            "unit": "ns",
            "range": "± 6.495232959906462"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.014095751568675041,
            "unit": "ns",
            "range": "± 0.005273599001049296"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0.002217065542936325,
            "unit": "ns",
            "range": "± 0.0028634912011883985"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3494.6951700846353,
            "unit": "ns",
            "range": "± 41.235807162965294"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3503.4340273539224,
            "unit": "ns",
            "range": "± 28.781231836928423"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f378b69f44320b5a9b9a4c26f55e8a6c3bb50ef1",
          "message": "test: mark the fake secrets in the redaction theory as test data (InspectCode S2068) (#488)\n\nFixes code-scanning alert 361 on main with a SuppressMessage on the one test method,\nthe same form the AotSmoke FakeDbConnection already uses for its fake connection string.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T22:44:32-05:00",
          "tree_id": "ffe007eddabbe45d1ccfacde60fec9b0932136cb",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/f378b69f44320b5a9b9a4c26f55e8a6c3bb50ef1"
        },
        "date": 1796615268058,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 341.8883713086446,
            "unit": "ns",
            "range": "± 4.110325435094568"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 292.36303965250653,
            "unit": "ns",
            "range": "± 1.1853547210117539"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 522.0218807856241,
            "unit": "ns",
            "range": "± 10.855772918085174"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 413.83336702982587,
            "unit": "ns",
            "range": "± 5.071164937152417"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 497.67218112945557,
            "unit": "ns",
            "range": "± 1.2739307933844244"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.019340113426248234,
            "unit": "ns",
            "range": "± 0.007720691423846731"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0.002494523301720619,
            "unit": "ns",
            "range": "± 0.00406717568391724"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.018413578470547993,
            "unit": "ns",
            "range": "± 0.018359733378289705"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3768.0225677490234,
            "unit": "ns",
            "range": "± 31.81612169992489"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3738.4794476826987,
            "unit": "ns",
            "range": "± 10.798952146467377"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45bbc023914e6ad941706eb8efd248abad84f762",
          "message": "Release v0.4.0 — Data 0.4.0 + EF6 0.3.0 (explicit EF6 overloads, net11.0, redaction fixes) (#497)\n\n* release: v0.4.0\n\nWolfgang.Extensions.Logging.Data 0.3.1 -> 0.4.0 and\nWolfgang.Extensions.Logging.Data.EntityFramework6 0.2.1 -> 0.3.0.\nBoth packages have src changes since v0.3.1; 0.x policy gives each a\nMINOR bump (EF6 also gains three explicit AddLoggingInterceptors\noverloads). EF6 PublicAPI.Unshipped folded into Shipped; changelog\nfragments assembled into CHANGELOG.md.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:41:16-05:00",
          "tree_id": "9db09cc9053a1cf35099e6396d8b871500802bb0",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/45bbc023914e6ad941706eb8efd248abad84f762"
        },
        "date": 1796665515326,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 303.6501064300537,
            "unit": "ns",
            "range": "± 0.6450815104215786"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 251.7243940035502,
            "unit": "ns",
            "range": "± 1.3773550835793826"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 439.2945432662964,
            "unit": "ns",
            "range": "± 0.8304490905274214"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 354.2822581926982,
            "unit": "ns",
            "range": "± 0.6615698796120899"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 434.6362584431966,
            "unit": "ns",
            "range": "± 1.1975663883253294"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.01494823582470417,
            "unit": "ns",
            "range": "± 0.009267505481383581"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.0008706419418255488,
            "unit": "ns",
            "range": "± 0.00019112466039672375"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 3054.394358317057,
            "unit": "ns",
            "range": "± 3.8675022233759475"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 3084.7062492370605,
            "unit": "ns",
            "range": "± 8.474114955244689"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2605e07429949d350cb4dd8d8a0000df74bd4ba8",
          "message": "chore(pack): advance PackageValidation baseline to 0.3.0/0.4.0 (#500)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:23:14-05:00",
          "tree_id": "4ca2ea7b441c2bbb1d88e35879f33d1f2ce793c0",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/2605e07429949d350cb4dd8d8a0000df74bd4ba8"
        },
        "date": 1796700575360,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 247.52961778640747,
            "unit": "ns",
            "range": "± 4.260553932837402"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 204.7547628879547,
            "unit": "ns",
            "range": "± 8.380182966334225"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 353.1623452504476,
            "unit": "ns",
            "range": "± 2.781683179582201"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 283.1600052515666,
            "unit": "ns",
            "range": "± 2.378321671812438"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 346.9135290781657,
            "unit": "ns",
            "range": "± 2.551236331454246"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0038945631434520087,
            "unit": "ns",
            "range": "± 0.0035439494762507925"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2524.6524403889975,
            "unit": "ns",
            "range": "± 8.626036971454527"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2531.3854649861655,
            "unit": "ns",
            "range": "± 7.40672187854592"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7060c6de1d5027d727070ca143544fd93509a2b9",
          "message": "Bump the dotnet-dependencies group with 8 updates (#503)\n\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.355\nBumps Microsoft.Data.Sqlite from 10.0.15 to 10.0.16\nBumps Microsoft.Extensions.Logging from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Logging.Abstractions from 11.0.0 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps nuget-license from 4.0.19 to 4.0.21\nBumps Roslynator.Analyzers from 5.0.1 to 5.1.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.355\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.Sqlite\n  dependency-version: 10.0.16\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-14T17:48:14-05:00",
          "tree_id": "fb6435d5eff9330d75dc9a03248880fd9b8c4fe3",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/7060c6de1d5027d727070ca143544fd93509a2b9"
        },
        "date": 1797288655185,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 192.02607361475626,
            "unit": "ns",
            "range": "± 1.3478674840291995"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 159.0806119441986,
            "unit": "ns",
            "range": "± 0.9730423130492786"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 280.65219179789227,
            "unit": "ns",
            "range": "± 1.1469769547932376"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 226.8702131907145,
            "unit": "ns",
            "range": "± 3.0544498637437165"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 269.1051712036133,
            "unit": "ns",
            "range": "± 2.473360748073988"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0016973900298277538,
            "unit": "ns",
            "range": "± 0.0029399657719225212"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.031868268425265946,
            "unit": "ns",
            "range": "± 0.05519746006180364"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2032.8582458496094,
            "unit": "ns",
            "range": "± 75.60706088199291"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2016.5705006917317,
            "unit": "ns",
            "range": "± 113.31768003736539"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "499e3ea46d5442134c22dc8c2bb932a626709b13",
          "message": "Bump the dotnet-dependencies group with 3 updates (#506)\n\nBumps jetbrains.resharper.globaltools from 2026.3.1 to 2026.3.2\nBumps Meziantou.Analyzer from 3.0.355 to 3.0.359\nBumps Microsoft.CodeAnalysis.CSharp from 5.12.0 to 5.13.0\n\n---\nupdated-dependencies:\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.359\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T18:04:56-05:00",
          "tree_id": "5f93636b18d537b59e610dce94535f78ff842959",
          "url": "https://github.com/Chris-Wolfgang/Extensions-Logging-Data/commit/499e3ea46d5442134c22dc8c2bb932a626709b13"
        },
        "date": 1798153691559,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger",
            "value": 270.32560364405316,
            "unit": "ns",
            "range": "± 2.270739137432462"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_EnabledLogger_NoExclusions",
            "value": 203.00381016731262,
            "unit": "ns",
            "range": "± 0.46735738438638164"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger",
            "value": 344.03310982386273,
            "unit": "ns",
            "range": "± 3.8166462385669147"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.LogDbCommand_EnabledLogger_NoExclusions",
            "value": 291.1174233754476,
            "unit": "ns",
            "range": "± 14.623828787055768"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_EnabledLogger",
            "value": 335.53185812632245,
            "unit": "ns",
            "range": "± 1.8956833329821228"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.Dictionary_DisabledLogger_FastPath",
            "value": 0.0010132025927305222,
            "unit": "ns",
            "range": "± 0.001194601703892935"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbCommandLoggerExtensionsBenchmarks.AnonymousObject_DisabledLogger_FastPath",
            "value": 0.0010641850531101227,
            "unit": "ns",
            "range": "± 0.0018432225806421165"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_DisabledLogger_FastPath",
            "value": 0.004547867303093274,
            "unit": "ns",
            "range": "± 0.00398907359144987"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_FullWork",
            "value": 2530.0286852518716,
            "unit": "ns",
            "range": "± 19.82443685436498"
          },
          {
            "name": "Wolfgang.Extensions.Logging.Data.Benchmarks.DbConnectionLoggerExtensionsBenchmarks.LogDbConnection_EnabledLogger_ExplicitDebugLevel",
            "value": 2381.6698252360025,
            "unit": "ns",
            "range": "± 25.236569933429863"
          }
        ]
      }
    ]
  }
}