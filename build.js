// Runs at BUILD time (railpack runs `npm run build`).
// We capture a build-time env var and bake it into a file that ships in the image.
// If build env vars work, BUILD_GREETING will have the value set during the build.
const fs = require("node:fs");

const baked = {
  buildGreeting: process.env.BUILD_GREETING ?? "(BUILD_GREETING was not set at build time)",
  builtAt: new Date().toISOString(),
};

fs.writeFileSync("built-info.json", JSON.stringify(baked, null, 2));
console.log("Baked build info:", baked);
