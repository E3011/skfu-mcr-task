import * as esbuild from "esbuild";
import { cp, mkdir, rm } from "node:fs/promises";

const outdir = "dist";
const watch = process.argv.includes("--watch");
const serve = process.argv.includes("--serve");

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });
await cp("public", outdir, { recursive: true });

const ctx = await esbuild.context({
  entryPoints: ["src/index.ts"],
  bundle: true,
  outdir,
  platform: "browser",
  target: ["es2020"],
  sourcemap: true,
  minify: !watch,
});

if (watch) await ctx.watch();
if (serve) {
  await ctx.serve({ servedir: outdir, port: 3000 });
  console.log("Открой http://localhost:3000");
}

if (!watch && !serve) {
  await ctx.rebuild();
  await ctx.dispose();
  console.log("Сборка готова в dist/");
}
