# taghunter-help-content

Single source of truth for the **Help** system shared by `studio-taghunter` and
`taghunter_playground`. Holds the markdown corpus, the shared React render **kit**,
and the build pipeline that copies + indexes content into each app and renders the PDF.

> Design + rationale: `~/.claude/plans/help-system-studio-playground.md`.

## Layout

```
common/        chapters shown in BOTH apps          (app: common)
studio/        studio-only chapters                  (app: studio)
playground/    playground-only chapters              (app: playground)
assets/        sparing screenshots/images (relative-path, bundled)
kit/           shared React components copied into each app at build
scripts/       generate.mjs (copy + index) · render-pdf.mjs (Puppeteer)
```

## How it reaches the apps

Each app invokes the generator at `predev` / `prebuild`. It:

1. Copies `common/` + the app's chapters into `<app>/src/help/_generated/chapters/`
   and `kit/` into `<app>/src/help/_generated/kit/` (both gitignored in the app).
2. Copies referenced images into `<app>/public/help-assets/`.
3. Emits `_generated/manifest.json`, `_generated/topicIndex.json`,
   `_generated/searchIndex.json`, and `_generated/index.ts` (Vite `?raw` glob + exports).
4. (`--pdf`) Renders the app's chapters to one print HTML and Puppeteer-prints
   `<app>/public/<app>-help.pdf`. Skipped with a warning if Puppeteer is unavailable.

Content is baked into the JS bundle (offline-safe for the Tauri playground).

## Usage

```
node scripts/generate.mjs --app studio     --out ../studio-taghunter [--pdf]
node scripts/generate.mjs --app playground --out ../taghunter_playground [--pdf]
```

`--out` defaults to cwd. The apps wrap this in `scripts/help.mjs` (resolves this
folder via submodule path → sibling → `HELP_CONTENT_DIR`).

## Authoring

- One chapter per `.md` file with frontmatter: `id, title, app, audience, group, order, summary`.
- Locale in the filename: `*.en.md` (EN-first; add `*.fr.md` siblings later).
- A field-level help topic is a heading carrying an explicit id; its first paragraph
  is the popover blurb:

  ```md
  ### Reuse cards {#launch.reuse-cards}
  Reuse cards lets the same card be re-scanned for a new team after a cooldown.
  ```

  Reference it in the UI as `<HelpDot topic="launch.reuse-cards" />`.

## Versioning

This is its own git repo. Wire into each app as a git submodule once it has a remote
(see the plan). Until then the generator is resolved via the sibling folder.
