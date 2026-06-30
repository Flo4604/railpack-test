// Runs at BUILD time for the web app.
// This app has 3 REQUIRED env vars (think: a Next.js site that reads these at
// build time). They have nothing to do with the API. If any is missing, the
// build fails hard — which is exactly what happens on Railpack today: the
// auto-detected `pnpm -r build` builds EVERY app in the workspace, so deploying
// the API still drags `web` into the build and dies here.
const fs = require("node:fs");

const REQUIRED = ["DATABASE_URL", "NEXT_PUBLIC_API_URL", "SESSION_SECRET"];

const missing = REQUIRED.filter((name) => !process.env[name]);

if (missing.length > 0) {
  console.error(
    `[@repo/web] build failed: missing required env var(s): ${missing.join(", ")}`,
  );
  process.exit(1);
}

fs.writeFileSync(
  "built-info.json",
  JSON.stringify({ builtAt: new Date().toISOString() }, null, 2),
);
console.log("[@repo/web] built ok");
