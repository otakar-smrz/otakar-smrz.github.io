---
name: paint
description: Create or change the paintings on the website, which are drawn by code as coarse brush strokes. Use when Otakar wants a new scene, season, motif, or a different feeling in a picture.
---

# Paint

Read `content/knowledge/design.md` first, above all the list of what was rejected.

`code/studio/paintings.html` draws every scene on its own canvas. Its main tools:

- `st(x, y, length, angle, width, colour, alpha)`: one broad, dry brush mark. Everything is built from these.
- `fill(colours, x0, y0, x1, y1, count, angle, lengths, widths)`: an area of marks
- `clip(path, draw)`: marks kept inside a shape
- `fir`, `trunk`, `leaves`, `rock`, `birch`, `cyp`, `maple`, `arch`: ready motifs. Some are declared inside the scene that first uses them.
- `start(canvas, seed)` and `small(id, seed)` begin a scene. Each has its own seed, so a change to one leaves the others as they were.

The stars of `desert`, `desert-east`, and `desert-orion` are real: `code/studio/sky.cjs` calculates them into `skies.js`. There are two lands: `dunes`, facing west, and `ridge`, facing east. Open `paintings.html#desert-orion/dunes` to try a sky over the other land, but never publish one land facing two ways.

Steps:

1. Change the scene, or add one with a new canvas and list it in `scenes` in `code/studio/paint.cjs`.
2. Run `node code/studio/paint.cjs name` for that scene only, and look at the result. Expect two or three rounds: check for shapes that read as something else, cut-off edges, and hard steps.
3. Large scenes are 2400 by 1200 or 900, small ones 960 by 720. Keep a file under about 400 KB.
4. Look at it in the page, on a phone width too, where the sides are cropped.
5. Update the alternative text in `content/words/` and the table in `content/knowledge/design.md`. If `forest` changes, paint `forest-dark` too, and make a new `content/images/preview.jpg` of 1200 by 600 pixels.
