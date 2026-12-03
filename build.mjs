import esbuild from "esbuild";
import fs from "fs";

await esbuild.build({
  entryPoints: ["src/main.js"],
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: "es2019",
  external: ["obsidian", "electron"],
  outfile: "dist/main.js",
  logLevel: "info",
  legalComments: "none",
});
fs.copyFileSync("manifest.json", "dist/manifest.json");
fs.copyFileSync("src/styles.css", "dist/styles.css");

// Salinan siap-pasang di folder release/ (ikut di-commit, untuk unduh manual dari repo)
fs.mkdirSync("release/toefl-study-hub", { recursive: true });
for (const f of ["main.js", "manifest.json", "styles.css"]) fs.copyFileSync("dist/" + f, "release/toefl-study-hub/" + f);
