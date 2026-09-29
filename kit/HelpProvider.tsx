import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { helpManifest, resolveChapterId } from '../index';

// Who is viewing — drives which chapters are visible in the docs page.
export type Audience = 'client' | 'admin' | 'operator';
export type DocTarget = { chapterId: string; anchor?: string };

type HelpContextValue = {
  audience: Audience;
  assetBase: string;
  pdf: string | null;
  /** Viewer UI language (bare code, e.g. 'fr') — drives which locale's help content renders. */
  lang: string;
  /** Open the docs page at a chapter (optionally an anchor). App routing is supplied via props. */
  openDoc: (chapterId: string, anchor?: string) => void;
  /** Open the bundled PDF using the app-specific opener. */
  openPdf: () => void;
  /** Monotonic counter; DocsShell watches this to consume a pending target within the same provider. */
  targetVersion: number;
  /** DocsShell reads (and clears) the pending deep-link target. */
  consumeTarget: () => DocTarget | null;
};

const HelpContext = createContext<HelpContextValue | null>(null);

// Pending deep-link target lives in sessionStorage so it SURVIVES navigation between
// shells with different HelpProvider instances (e.g. studio editor → /admin or /my/help).
// Using useRef inside one provider would lose the target when the new provider mounts.
const PENDING_TARGET_KEY = 'taghunter-help.pendingTarget';

function writePending(target: DocTarget): void {
  try { sessionStorage.setItem(PENDING_TARGET_KEY, JSON.stringify(target)); } catch {}
}
function readPending(): DocTarget | null {
  try {
    const raw = sessionStorage.getItem(PENDING_TARGET_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DocTarget;
  } catch { return null; }
}
function clearPending(): void {
  try { sessionStorage.removeItem(PENDING_TARGET_KEY); } catch {}
}

export function useHelp(): HelpContextValue {
  const ctx = useContext(HelpContext);
  if (!ctx) throw new Error('useHelp must be used within <HelpProvider>');
  return ctx;
}

export function HelpProvider(props: {
  audience: Audience;
  /** Navigate the host app to the docs page (React Router in studio, state machine in playground). */
  navigateToDocs: () => void;
  /** Open a bundled PDF file (browser download in studio, OS viewer in playground). */
  openPdfFile: (pdf: string) => void;
  /** URL prefix for bundled images: '/' in studio, '' in playground. */
  assetBase?: string;
  /** Viewer UI language (e.g. i18next's `language`). Selects the help locale; defaults to 'en'. */
  lang?: string;
  children: ReactNode;
}): JSX.Element {
  const { audience, navigateToDocs, openPdfFile, assetBase = '/', lang = 'en', children } = props;
  const [targetVersion, setTargetVersion] = useState(0);
  const pdf = helpManifest.pdf;

  const openDoc = useCallback((chapterId: string, anchor?: string) => {
    // A retired chapter id (e.g. "cards") lands on the chapter that now holds it.
    const target = resolveChapterId(chapterId, lang);
    writePending({ chapterId: target.chapter, anchor: anchor ?? target.anchor });
    setTargetVersion((v) => v + 1);
    navigateToDocs();
  }, [navigateToDocs, lang]);

  const openPdf = useCallback(() => {
    if (pdf) openPdfFile(pdf);
  }, [pdf, openPdfFile]);

  const consumeTarget = useCallback(() => {
    const t = readPending();
    if (t) clearPending();
    return t;
  }, []);

  return (
    <HelpContext.Provider value={{ audience, assetBase, pdf, lang, openDoc, openPdf, targetVersion, consumeTarget }}>
      {children}
    </HelpContext.Provider>
  );
}

/** Is a chapter's audience visible to the current viewer? */
export function audienceVisible(chapterAudience: string, viewer: Audience): boolean {
  if (chapterAudience === 'all') return true;
  if (viewer === 'admin') return chapterAudience === 'client' || chapterAudience === 'admin';
  return chapterAudience === viewer;
}
