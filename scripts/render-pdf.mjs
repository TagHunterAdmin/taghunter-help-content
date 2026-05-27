// Render an app's ordered chapters to one print HTML and Puppeteer-print it to PDF.
// Reuses the SAME remark pipeline as the docs page so content/structure match; styling
// is a print stylesheet. Returns true on success, false (with a warning) if Puppeteer
// is unavailable or fails — the docs page still works without the PDF.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkHeadingId from '../kit/remarkHeadingId.js';

const htmlProc = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkHeadingId)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypeStringify, { allowDangerousHtml: true });

const PRINT_CSS = `
  * { box-sizing: border-box; }
  body { font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
    color: #0f172a; line-height: 1.6; font-size: 12pt; margin: 0; }
  .cover { page-break-after: always; padding: 30vh 0 0; text-align: center; }
  .cover h1 { font-size: 32pt; margin: 0 0 8pt; }
  .cover p { color: #64748b; }
  .chapter { page-break-before: always; }
  .chapter:first-of-type { page-break-before: avoid; }
  h1 { font-size: 22pt; border-bottom: 2px solid #e2e8f0; padding-bottom: 6pt; margin-top: 0; }
  h2 { font-size: 16pt; margin-top: 18pt; }
  h3 { font-size: 13pt; color: #334155; }
  code { background: #f1f5f9; padding: 1pt 4pt; border-radius: 3pt; font-size: 90%; }
  pre { background: #f1f5f9; padding: 10pt; border-radius: 6pt; overflow-x: auto; }
  img { max-width: 100%; border: 1px solid #e2e8f0; border-radius: 6pt; }
  a { color: #2563eb; text-decoration: none; }
`;

function rewriteImageSrcs(html, assetsDir) {
  return html.replace(/(<img[^>]+src=")(?!https?:|file:)([^"]+)(")/g, (_m, a, src, c) => {
    const url = pathToFileURL(path.join(assetsDir, path.basename(src))).href;
    return `${a}${url}${c}`;
  });
}

const TITLES = { studio: 'Taghunter Studio — Help', playground: 'Taghunter Playground — Help' };

export async function renderPdf({ app, chapters, outFile, assetsDir }) {
  let puppeteer;
  try {
    puppeteer = (await import('puppeteer')).default;
  } catch {
    console.warn('[help] puppeteer not installed — skipping PDF (run `npm i` in taghunter-help-content). Docs page still works.');
    return false;
  }

  const sections = [];
  for (const c of chapters) {
    let body = String(await htmlProc.process(c.body));
    body = rewriteImageSrcs(body, assetsDir);
    sections.push(`<section class="chapter">${body}</section>`);
  }

  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${PRINT_CSS}</style></head>
<body>
  <div class="cover"><h1>${TITLES[app]}</h1><p>Generated ${new Date().toISOString().slice(0, 10)}</p></div>
  ${sections.join('\n')}
</body></html>`;

  let browser;
  try {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setContent(doc, { waitUntil: 'networkidle0' });
    await page.pdf({
      path: outFile,
      format: 'A4',
      printBackground: true,
      margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' },
    });
    return true;
  } catch (e) {
    console.warn(`[help] PDF render failed (${e.message}) — skipping. Docs page still works.`);
    return false;
  } finally {
    if (browser) await browser.close();
  }
}
