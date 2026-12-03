# 87Actual / Lab

The museum: a map of everything I'm building, live at **lab.symbrook.io**.

- **Gallery**: builds, as a D3 map. Select an exhibit to open its write-up.
- **R&D**: the studio in the back. Hypothetical work, graded Established / Plausible / Speculative, each linked to its own repo.

## How it's built

Hand-written HTML, CSS and JavaScript. No build step, no frameworks, no trackers. D3 is vendored in `js/` (ISC license, see `js/d3.LICENSE.txt`), so the site loads nothing from anyone else's servers.

```
index.html          the page
css/style.css       the gallery: museum wall, graffiti, panels
css/rnd.css         the R&D room: HUD, star map, codec cards
js/map.js           gallery map, entrance, About and Contact
js/rnd.js           R&D star map
data/exhibits.json  all the words: edit this, not the code
img/                portrait and images
```

## Run it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly won't load the data file.)
