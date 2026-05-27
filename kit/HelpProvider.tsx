import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { helpManifest } from '../index';

// Who is viewing — drives which chapters are visible in the docs page.
export type Audience = 'client' | 'admin' | 'operator';
export type DocTarget = { chapterId: string; anchor?: string };

type HelpContextValue = {
  audience: Audience;
  assetBase: string;
  pdf: string | null;
  /** Open the docs page at a chapter (optionally an anchor). App routing is supplied via props. */
  openDoc: (chapterId: string, anchor?: string) => void;
  /** Open the bundled PDF using the app-specific opener. */
  openPdf: () => void;
  /** Monotonic counter; DocsShell watches this to consume a pending target. */
  targetVersion: number;
  /** DocsShell reads (and clears) the pending deep-link target. */
  consumeTarget: () => DocTarget | null;
};

const HelpContext = createContext<HelpContextValue | null>(null);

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
  children: ReactNode;
}): JSX.Element {
  const { audience, navigateToDocs, openPdfFile, assetBase = '/', children } = props;
  const targetRef = useRef<DocTarget | null>(null);
  const [targetVersion, setTargetVersion] = useState(0);
  const pdf = helpManifest.pdf;

  const openDoc = useCallback((chapterId: string, anchor?: string) => {
    targetRef.current = { chapterId, anchor };
    setTargetVersion((v) => v + 1);
    navigateToDocs();
  }, [navigateToDocs]);

  const openPdf = useCallback(() => {
    if (pdf) openPdfFile(pdf);
  }, [pdf, openPdfFile]);

  const consumeTarget = useCallback(() => {
    const t = targetRef.current;
    targetRef.current = null;
    return t;
  }, []);

  return (
    <HelpContext.Provider value={{ audience, assetBase, pdf, openDoc, openPdf, targetVersion, consumeTarget }}>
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
