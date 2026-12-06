# CurioForge Panel Pursuit

[Play Panel Pursuit](https://hrogue143.github.io/curioforge-panel-pursuit/)

Practice finding panels in the Windows desktop editions of Adobe Illustrator, Photoshop, and InDesign 2025. Read a design brief, open the Window menu, and find the panel you would use. Compare the native desktop reference with the Marsh Studies practice file and enlarge either view to inspect the controls.

| Edition | Panels | Briefs |
| --- | ---: | ---: |
| Illustrator | 25 | 50 |
| Photoshop | 23 | 46 |
| InDesign | 24 | 48 |

InDesign opens with Pages, Layers, and Properties. Its field-guide spreads cover layout, typography, tables, links, and print preparation. Choose an 8-brief, 16-brief, or every-panel round in Settings. Your first choice earns the point. The results screen lets you revisit panels and practice missed items.

## Play locally

Download `docs/index.html` and open it in a browser. The artwork, panel references, and icons are embedded. Round progress is local to each browser when storage is available. The in-game reference credits open the original sources online.

## Update the game

Edit the files under `src/`. Panel images and their source notes are in `src/references/`. To rebuild the page that GitHub Pages serves, run the following command with Node.js 18 or newer and commit the updated `docs/index.html` along with the source edits.

```sh
node build.mjs --pages
```

GitHub Pages publishes `main` from `/docs` at the play link above.
