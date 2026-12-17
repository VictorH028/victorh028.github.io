# AGENTS.md (victorh028.github.io)

## What this repo is
- Jekyll site for `https://victorh028.github.io` (GitHub Pages). Active branch: `gh-pages`.
- Theme: Minimal Mistakes remote theme (`remote_theme: mmistakes/minimal-mistakes@4.15.1`, skin `haxor`) configured in `_config.yml`.
- No CI workflows, tests, or linters are defined in this repo.

## Dev commands (Jekyll)
- Install deps (when gems missing): `bundle install`
- Local preview: `bundle exec jekyll serve` (Gemfile comment; uses `github-pages`/Jekyll stack; `_config.yml` notes restart needed after config changes)
- Build static site: `bundle exec jekyll build`
- Run commands from repo root. In Termux, use normal user tooling (no `sudo`); prefer `$PREFIX`/Termux packages for Ruby/bundler setup.

## Content/layout conventions
- Posts: `_posts/YYYY-MM-DD-slug.md` with YAML front matter (`layout: single` is common here), `title/date/categories/tags`, and teaser/header image paths like `/assets/images/...`.
- Existing post filenames are not perfectly consistent (some use non-zero-padded dates, e.g. `2025-1-26-...`); match nearby naming when editing, prefer zero-padded `YYYY-MM-DD` for new posts.
- Pages: `_pages/*.md` (archives/search/about). Navigation lives in `_data/navigation.yml`; archive pages use `layout: posts|categories|tags` as configured.
- `notas.md` (root) contains local image-size notes: `500x300.png` (images), `88x88.png` (logo).

## Repo-specific gotchas
- `_site/` is present and tracked in git (unusual for a source repo). Do not regenerate or commit bulk `_site/` churn unless the user explicitly wants built output updated.
- `README.md` is intentionally minimal; `_config.yml`, `Gemfile`, and existing `_posts`/`_pages` are the real source of truth for behavior.

## `demon-packages/` (Termux apt repo subtree)
- Contains published `.deb` artifacts plus apt repo metadata (`dists/`, `Release*`, key files) and package manifests under `packages/*/manifest.json`.
- `demon-packages/update.sh` regenerates repo metadata: `termux-apt-repo . . stable extras` (run from inside `demon-packages/`).
- Treat `.deb` files and `dists/` metadata as published artifacts; update them deliberately when changing packages/manifests, not as side effects of site edits.
