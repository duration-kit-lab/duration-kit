# duration-kit

Parse and format short durations such as `1h30m`.

This is a sandbox repository for trying out automated change pipelines. It is not a published package, and no
licence is granted.

## Use

```js
import { parseDuration, formatDuration } from './src/duration.js';

parseDuration('1h30m'); // 5400
formatDuration(5400);   // '1h30m'
```

## Checks

Both run on every pull request (`.github/workflows/gates.yml`), and both must pass before a change lands.

| Check | Command | What it proves |
|---|---|---|
| `test` | `node --test` | The unit tests pass |
| `spec-binding` | `node tools/spec-binding.mjs` | Every scenario in `specs/` is cited by a test, and every citation names a real scenario |

There are no dependencies to install. Node 20 or later.

## Changing it

Read `CONTRIBUTING.md` first.
