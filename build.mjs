import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL(".", import.meta.url));
const read = name => readFile(join(root, "src", name), "utf8");
const parts = ["art.js", "indesign/art.js", "ai.js", "ps.js", "indesign/layout.js", "indesign/type.js",
  "indesign/print.js", "rounds.js", "menu.js", "panel-previews.js", "game.js"];
const idStyles = await Promise.all(["layout", "type", "print"].map(name => read("indesign/" + name + ".css")));
const [shell, icons, css, manifest, docks, ...scripts] = await Promise.all([
  read("shell.html"), read("icons.svg"), read("style.css"), read("references/index.json"), read("references/dock-icons.json"), ...parts.map(read)
]);
const references = JSON.parse(manifest);
for (const [edition, panels] of Object.entries(references)) {
  for (const ref of Object.values(panels)) {
    if (!/^[a-z0-9-]+\.webp$/.test(ref.file) || !ref.source.startsWith("https://") ||
        !ref.context || !ref.versionEvidence || !ref.width || !ref.height) {
      throw new Error("Incomplete panel reference: " + ref.file);
    }
    const bytes = await readFile(join(root, "src", "references", edition, ref.file));
    if (bytes.toString("ascii", 8, 12) !== "WEBP") throw new Error("Expected WebP: " + ref.file);
    ref.image = "data:image/webp;base64," + bytes.toString("base64");
    delete ref.file;
  }
}
const js = '"use strict";\nconst panelReferences = ' + JSON.stringify(references) +
  ';\nconst panelDockIcons = ' + JSON.stringify(JSON.parse(docks)) + ';\n' + scripts.join("\n");
new vm.Script(js);
const html = shell.replace("/* GAME_STYLES */", () => [css, ...idStyles].join("\n"))
  .replace("<!-- ICON_BANK -->", () => icons)
  .replace("/* GAME_CODE */", () => js.replace(/<\/script/gi,"<\\/script"));
const output = join(root, process.argv.includes("--pages") ? "docs" : "dist");
await mkdir(output, {recursive:true});
await writeFile(join(output, "index.html"), html);
