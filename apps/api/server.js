// Runs at RUNTIME (railpack runs `npm start`).
// Serves the value baked in at build time on `/`, so you can confirm
// build-time env vars survived into the image.
const fs = require("node:fs");
const http = require("node:http");

const port = process.env.PORT || 3000;

let baked;
try {
  baked = JSON.parse(fs.readFileSync("built-info.json", "utf8"));
} catch {
  baked = { buildGreeting: "(built-info.json missing — build step did not run)", builtAt: null };
}

const server = http.createServer((req, res) => {
  const body = {
    message: "railpack-test is running",
    buildTime: {
      buildGreeting: baked.buildGreeting,
      builtAt: baked.builtAt,
    },
    runtime: {
      // Same var read at runtime, for comparison with the build-time value.
      buildGreeting: process.env.BUILD_GREETING ?? "(not set at runtime)",
    },
  };

  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(body, null, 2));
});

server.listen(port, () => {
  console.log(`Listening on :${port}`);
});
