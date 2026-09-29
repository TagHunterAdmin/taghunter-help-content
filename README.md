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
legacy-fr/     earlier French corpora, kept for reference — NOT scanned
               (root: pre-2026-08 chapters · v4-2026-09/: the 30-chapter "Manuel" replaced by v5)
```

## The current manual

The French corpus (`common/*.fr.md`, 31 chapters) is the **Aide Tag Hunter**, v5 of the
text written by Ludiom (September 2026), every chapter `app: common` so both apps show it
all. It has two parts:

- **Fiches pratiques** (group `Fiches pratiques`, order 5-110): an index page, then eleven
  one-page, printable situations (`fiche-veille` … `fiche-depannage`). They come first.
- **La référence** (groups `Les bases`, `Playground`, `Studio`, `Sur le terrain`,
  order 210-530): nineteen numbered chapters, the targets of the `?` popovers and search.

Writing rules the text follows: "vous", never "client" for the licensee, one word per notion
(modèle, puce, balise, biper, poste mère, poste satellite, poste opérateur, compte rendu),
no long dash, no URL/API/technical id, no commercial copy, nothing "à compléter". UI labels
are quoted exactly as the French UI shows them.

`fr` is the pivot locale.

The older English and Spanish chapters are untouched and keep their own, smaller
chapter set until they are retranslated against the new structure.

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

- One chapter per `.md` file with frontmatter: `id, title, app, audience, group, order, summary`,
  and optionally `aliases`.
- Locale in the filename: `*.fr.md`, `*.en.md`, `*.es.md`. **No locale is required** — a
  chapter may exist in French only.
- **Each locale carries its own chapter list**: a chapter belongs to a locale when its
  `*.<locale>.md` file exists. That is what lets the French manual be restructured while
  English and Spanish keep their previous chapters, with no duplicates in either sidebar.
  Translating a chapter = adding the sibling file with the **same `id`** so `doc:` deep
  links resolve in both languages. A locale with no chapters at all falls back to `fr`.
- `order` drives both the sidebar and the printed order; `group` names the sidebar
  section, and groups appear in the order their first chapter does.
- A field-level help topic is a heading carrying an explicit id; its first paragraph
  is the popover blurb:

  ```md
  ### Reuse cards {#launch.reuse-cards}
  Reuse cards lets the same card be re-scanned for a new team after a cooldown.
  ```

  Reference it in the UI as `<HelpDot topic="launch.reuse-cards" />`.

- **Ids referenced by the apps must not be renamed.** Chapters: `cards`, `devices`,
  `launching-a-game`, `patterns`, `scenario-editor`, `scenarios`, `settings`,
  `statistics`. When a restructure retires one of them, keep it alive as an **alias** on
  the chapter that now holds the content (`aliases: [cards#hardware.cards]`, an old id with
  an optional anchor). The generator writes `aliasesByLocale` into the manifest, refuses an
  alias that collides with a real id or points at a missing heading, and the kit's
  `openDoc` resolves it. In French today: `cards` → `hardware#hardware.cards`,
  `scenario-editor` → `studio#studio.editor`, `statistics` → `studio#studio.statistics`. Topics: `devices.bucket-{in-game,available,offline}`, `devices.play`,
  `devices.stop`, `devices.router-pairing`, `editor.translations`, `editor.typography`,
  `launch.{auto-register,auto-reset,duration,language,player-language,random-name,
  reuse-cards,score-type}`, `patterns.assignments`, `security.pin`, `team.language`.
  Renaming one silently empties a `?` popover — grep the apps first.

## Versioning

This is its own git repo. Wire into each app as a git submodule once it has a remote
(see the plan). Until then the generator is resolved via the sibling folder.
