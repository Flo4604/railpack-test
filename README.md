# railpack-test

Tiny Node app to verify Railpack **build-time env vars** are baked into the image
and visible at runtime.

- `build.js` runs during `npm run build` (railpack build step). It reads
  `BUILD_GREETING` from the build env and writes it to `built-info.json`.
- `server.js` runs during `npm start`. It serves the baked value on `/`.

## What to set

Set a build env var named `BUILD_GREETING` when deploying. Then open `/`:

```json
{
  "message": "railpack-test is running",
  "buildTime": { "buildGreeting": "<your value>", "builtAt": "..." },
  "runtime": { "buildGreeting": "..." }
}
```

If `buildTime.buildGreeting` shows your value, build env vars work.
