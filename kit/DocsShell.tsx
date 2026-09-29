import { useEffect, useMemo, useRef, useState } from 'react';
import MiniSearch from 'minisearch';
import { BookOpen, FileDown, Menu, Search, X } from 'lucide-react';
import { getChapter, getChapters, getSearch, helpManifest } from '../index';
import type { ChapterMeta } from '../index';
import { audienceVisible, useHelp } from './HelpProvider';
import { Markdown } from './Markdown';
import { kitLabel } from './strings';

type Group = { name: string; chapters: ChapterMeta[] };

export function DocsShell(): JSX.Element {
  const help = useHelp();
  const contentRef = useRef<HTMLDivElement>(null);
  const pendingAnchor = useRef<string | undefined>(undefined);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  // Bumped on every consumed deep link, so a link to a heading of the chapter already on
  // screen still scrolls (selectedId alone would not change, and the effect would not run).
  const [jumpNonce, setJumpNonce] = useState(0);

  const visible = useMemo(
    () => getChapters(help.lang).filter((c) => audienceVisible(c.audience, help.audience)),
    [help.audience, help.lang],
  );

  const groups = useMemo(() => {
    const out: Group[] = [];
    for (const c of visible) {
      let g = out.find((x) => x.name === c.group);
      if (!g) { g = { name: c.group, chapters: [] }; out.push(g); }
      g.chapters.push(c);
    }
    return out;
  }, [visible]);

  const [selectedId, setSelectedId] = useState<string | undefined>(visible[0]?.id);

  const mini = useMemo(() => {
    const ms = new MiniSearch({
      fields: ['title', 'headings', 'text'],
      storeFields: ['title', 'group'],
      searchOptions: { boost: { title: 3, headings: 2 }, prefix: true, fuzzy: 0.2 },
    });
    const ids = new Set(visible.map((c) => c.id));
    ms.addAll(getSearch(help.lang).filter((d) => ids.has(d.id)).map((d) => ({ ...d, headings: d.headings.join(' ') })));
    return ms;
  }, [visible, help.lang]);

  const results = query.trim() ? mini.search(query.trim()).slice(0, 8) : [];

  // Consume a pending deep-link target (from a HelpDot/HelpButton).
  useEffect(() => {
    const t = help.consumeTarget();
    if (!t) return;
    if (visible.some((c) => c.id === t.chapterId)) {
      setSelectedId(t.chapterId);
      pendingAnchor.current = t.anchor;
      setMobileOpen(false);
      setJumpNonce((n) => n + 1);
    }
  }, [help.targetVersion]); // eslint-disable-line react-hooks/exhaustive-deps

  // After the chapter renders, scroll to the anchor (or top).
  useEffect(() => {
    const id = setTimeout(() => {
      if (pendingAnchor.current) {
        document.getElementById(pendingAnchor.current)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        pendingAnchor.current = undefined;
      } else {
        contentRef.current?.scrollTo({ top: 0 });
      }
    }, 0);
    return () => clearTimeout(id);
  }, [selectedId, jumpNonce]);

  function select(id: string) {
    pendingAnchor.current = undefined;
    setSelectedId(id);
    setQuery('');
    setMobileOpen(false);
  }

  const sidebar = (
    <div className="flex h-full w-72 shrink-0 flex-col border-r border-slate-200 bg-slate-50">
      <div className="relative border-b border-slate-200 p-3">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={kitLabel(help.lang, 'searchPlaceholder')}
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
        />
        {results.length > 0 && (
          <div className="absolute left-3 right-3 top-full z-20 mt-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
            {results.map((r) => (
              <button
                key={r.id}
                onClick={() => select(r.id as string)}
                className="block w-full px-3 py-2 text-left text-sm hover:bg-slate-50"
              >
                <span className="font-medium text-slate-800">{r.title as string}</span>
                <span className="ml-2 text-xs text-slate-400">{r.group as string}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        {groups.map((g) => (
          <div key={g.name} className="mb-4">
            <div className="mb-1 px-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{g.name}</div>
            {g.chapters.map((c) => (
              <button
                key={c.id}
                onClick={() => select(c.id)}
                className={`block w-full rounded-md px-2 py-1.5 text-left text-sm
                  ${c.id === selectedId ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'}`}
              >
                {c.title}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {helpManifest.pdf && (
        <button
          onClick={help.openPdf}
          className="m-3 flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <FileDown className="h-4 w-4" /> {kitLabel(help.lang, 'openPdf')}
        </button>
      )}
    </div>
  );

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* mobile top bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 p-2 md:hidden">
        <button onClick={() => setMobileOpen((o) => !o)} className="rounded-md p-2 hover:bg-slate-100">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <BookOpen className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-medium text-slate-700">{kitLabel(help.lang, 'help')}</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className={`${mobileOpen ? 'block' : 'hidden'} md:block`}>{sidebar}</div>
        <div ref={contentRef} className="min-w-0 flex-1 overflow-y-auto px-6 py-6 md:px-10">
          {selectedId && getChapter(selectedId, help.lang) ? (
            <div className="mx-auto max-w-3xl">
              <Markdown source={getChapter(selectedId, help.lang)!} />
            </div>
          ) : (
            <p className="text-slate-500">{kitLabel(help.lang, 'noChapters')}</p>
          )}
        </div>
      </div>
    </div>
  );
}
