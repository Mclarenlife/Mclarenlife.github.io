# McLary Portfolio

The published site is https://mclarenlife.github.io/.

This repository contains the generated static output of https://github.com/Mclarenlife/McLary.
Edit the source repository, run its build and checks, and replace this repository's root with the contents of build/.
GitHub Pages publishes the main branch. Keep .nojekyll in the root.

Source commit: f2df78f762f40b00c8a405b609d14db747c3187c

The interactive Texite workspace at /texite/ uses the [0.12.1 stable desktop frontend](https://github.com/Mclarenlife/Texite/releases/tag/v0.12.1). Its eighth walkthrough demonstrates reference discovery with two local sample publications. Both installers are hosted on the official download server.

## Chartelis subsite

Chartelis is published at `/chartelis/` and appears in WORK under APPs with the 1600 × 800 cover `/covers/chartelis-v1.webp`. The standalone site uses relative resource URLs and contains no server-side dependencies.

The 2026-12-02 addition preserves the currently published portfolio bundle and existing projects, inserts only the Chartelis project metadata, and updates its content-hashed entry URL. The independent source project and cover design sources are maintained in the local `sites/Chartelis` project; the portfolio source build includes `scripts/build-chartelis.mjs`.
