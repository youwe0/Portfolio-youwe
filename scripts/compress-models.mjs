// Optional: shrink GLBs further (dedupe, prune, Draco). drei's useGLTF decodes Draco automatically.
//   npm run models:compress
import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";
for (const f of readdirSync("public/models").filter((f) => f.endsWith(".glb"))) {
  const p = `public/models/${f}`;
  execSync(`npx gltf-transform optimize ${p} ${p} --compress draco --texture-compress false`, { stdio: "inherit" });
}
