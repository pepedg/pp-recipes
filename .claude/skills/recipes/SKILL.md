---
name: recipes
description: How this recipe website is built. Use to understand, edit, correct or restyle an existing recipe, its drawing, the front page or cooking mode. To add a new recipe, use add-recipe.
---
# Recipe website

Each recipe is its own small website with its own address, such as `/garlic-prawns/`. **The structure and the tools are the same for every recipe. The tablecloth, colours and dish are its own.** Plain HTML, CSS and JavaScript, no dependencies. A short script turns each recipe's data into its page.

## Where things are

| Path | Holds |
|---|---|
| `recipes/<slug>/recipe.json` | Everything about one recipe. The folder name is its address |
| `recipes/<slug>/dish.svg` | The drawing. Written by `add-recipe/drawing/dishes.mjs`, so change it there |
| `recipes/<slug>/photo.jpg` | Optional photo of the finished dish. Replaces the drawing by itself |
| `site/` | Shared look and behaviour: tablecloths, recipe page, cooking mode, timers, amounts |
| `scripts/build.mjs` | Checks all recipes and writes the website to `_site/` (not committed) |

## recipe.json

- `minutes`: total time. `servings`: what the amounts are written for. `added`: newest comes first on the front page.
- `original` with `originalLang`: the dish's name in its own language, only when it differs from the title.
- `source`: `name` and `url` of the page or post it comes from. Leave it out only for the owner's own recipes.
- `look`: `cloth` is a `.cloth-…` pattern from `site/base.css`. `color` and `thread` are its two colours. `accent` is used for buttons and text, so it must be dark; the build checks it.
- Ingredient: `id`, `name`, `qty` with an optional `unit`, or `loose` ("to taste"). `many` is the plural, for things counted without a unit. `short` is the name used inside steps. `optional: true` moves it to its own list. `no` and `noNote` are the Norwegian name and note, for shopping; every ingredient needs `no`.
- Step: `title`, `text`, `uses` (ingredient ids), `cue` (how it looks when it's ready), `optional`, and `timer` in minutes with a `timerLabel`.
- Units and their rounding are in `site/amounts.js`. Metric only.

## Rules that always hold

- **English**, with ingredients also in Norwegian. Sentence case.
- **A timer only for a fixed time.** "Until golden" is a `cue`, not a timer.
- **Amounts live only in the ingredients**, because the page scales them. In step text write "half the oil", never "1 tbsp of oil".
- **The site is public.** No private names or notes. Text in our own words, our own drawings, the owner's own photos.
- **Never rename a recipe folder.** Links and QR codes point to it. Links are relative and never start with `/`.
- **Phone first**, read at arm's length with wet hands: large text, tap targets of at least 44 px, visible focus, reduced motion respected.
- For a restyle use `frontend-design`, and review with `web-design-guidelines`. This file wins where they differ.

## Verify

1. `node scripts/build.mjs`. Pull requests run it too.
2. Serve `_site` under a path, as GitHub Pages does: `mkdir -p /tmp/s && ln -sfn "$PWD/_site" /tmp/s/pp-recipes && python3 -m http.server -d /tmp/s 8000`, then open `/pp-recipes/`.
3. Look at the front page and the changed recipe at 320, 390 and 1280 px, light and dark: no sideways scrolling, no console errors. Try servings, Norsk, a timer and cooking mode.
4. Open a pull request. **Merging into `main` publishes**, so leave that to the owner.
