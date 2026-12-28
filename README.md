# Recipes

Home recipes to cook from, step by step: https://pepedg.github.io/pp-recipes/

Every recipe has its own address, its own tablecloth and a drawing of the dish. The page scales the amounts, shows the ingredients in English or Norwegian, and has a cooking mode with one step at a time, timers and a screen that stays on.

## Adding a recipe

Ask Claude in this repository, with a link, a screenshot, a screen recording or the text. The method is in `.claude/skills/add-recipe`. How the site is built is in `.claude/skills/recipes`.

By hand: add a folder to `recipes/` with a `recipe.json` and a `dish.svg`, then run

    node scripts/build.mjs

It checks every recipe and writes the website to `_site/`. There is nothing to install.

## Publishing

GitHub Pages (Settings > Pages > Source: **GitHub Actions**) publishes every push to `main`, through `.github/workflows/pages.yml`.

The code is under the MIT licence. The typefaces, Caprasimo and Hanken Grotesk, are under the SIL Open Font License, in `site/fonts/`.
