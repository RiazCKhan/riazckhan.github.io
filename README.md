# riazckhan.github.io

Riaz Khan's portfolio: a desktop-style site with a top bar, icons on a wallpaper, and windows for About, Resume, Blog and projects. Every window has its own address, and the browser's Back button moves between them. Phones get the same apps as an icon grid, with windows filling the screen below the top bar.

It will be live at **https://riazckhan.github.io** (GitHub Pages) once the real content is in; until then that address shows the old teaser page.

## Stack

- [Astro](https://astro.build): every page is plain HTML built ahead of time; about 7 KB of JavaScript per page, compressed (the limit is 80 KB).
- Astro's client router swaps windows without reloading the page.
- [Playwright](https://playwright.dev) checks in Chromium and WebKit, run on every pull request.

## Run it

Needs Node 22.23 or newer (`.nvmrc` pins 26).

```sh
nvm use
npm ci
npm run dev        # local site at http://localhost:4321
npm run build      # checks the content, then builds into dist/
npm run preview    # serves dist/ at http://localhost:4321, as it will be published
npm test           # builds the test sites and the real site, and runs the Playwright checks
```

## Add or change content

Everything is Markdown in `src/content/`: `about.md`, `resume.md`, `projects/<id>.md`, `posts/<id>.md`, plus images in `src/content/images/`. A project's or post's file name is its address (`/projects/<id>/`, `/blog/<id>/`). The fields and rules are in [`docs/spec/07-content.md`](docs/spec/07-content.md). Run `npm run build` to check your changes: it stops with a message if something is wrong.

## Docs

- [`docs/roadmap.md`](docs/roadmap.md): what's built and what's next.
- [`docs/spec/decisions.md`](docs/spec/decisions.md): every decision, the source of truth.
- [`docs/spec/`](docs/spec/): one spec per section of the build.
- [`CLAUDE.md`](CLAUDE.md): how AI agents work on this repo.

## Publishing

GitHub Actions builds the site, runs the checks (including a smoke check of the real build) and publishes to GitHub Pages. The site goes live once the real content is in; until then publishing runs only when started by hand (`deploy.yml`). The go-live steps are in [`docs/spec/08-launch.md`](docs/spec/08-launch.md).
