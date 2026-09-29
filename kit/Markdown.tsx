import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import remarkHeadingId from './remarkHeadingId.js';
import { useHelp } from './HelpProvider';

// react-markdown's default sanitizer drops unknown schemes, which turned every `doc:` link's
// href into "" (= the current page, e.g. /admin, once copied out of the app). Keep `doc:` so
// the link renderer below can map it to a real in-page anchor.
function urlTransform(url: string): string {
  return url.startsWith('doc:') ? url : defaultUrlTransform(url);
}

// Self-contained prose styling (no @tailwindcss/typography dependency in either app).
export function Markdown({ source }: { source: string }): JSX.Element {
  const { openDoc, assetBase } = useHelp();
  return (
    <div className="text-slate-700">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkHeadingId]}
        rehypePlugins={[rehypeSlug]}
        urlTransform={urlTransform}
        components={{
          h1: ({ children, ...p }) => <h1 className="text-2xl font-bold text-slate-900 mt-2 mb-4 scroll-mt-20" {...p}>{children}</h1>,
          h2: ({ children, ...p }) => <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-3 scroll-mt-20" {...p}>{children}</h2>,
          h3: ({ children, ...p }) => <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-2 scroll-mt-20" {...p}>{children}</h3>,
          p: ({ children }) => <p className="my-3 leading-relaxed">{children}</p>,
          ul: ({ children }) => <ul className="my-3 ml-5 list-disc space-y-1">{children}</ul>,
          ol: ({ children }) => <ol className="my-3 ml-5 list-decimal space-y-1">{children}</ol>,
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
          blockquote: ({ children }) => <blockquote className="my-3 border-l-4 border-slate-200 pl-4 text-slate-600 italic">{children}</blockquote>,
          code: ({ children }) => <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.85em] text-slate-800">{children}</code>,
          pre: ({ children }) => <pre className="my-3 overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">{children}</pre>,
          table: ({ children }) => <table className="my-3 w-full border-collapse text-sm">{children}</table>,
          th: ({ children }) => <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left font-semibold">{children}</th>,
          td: ({ children }) => <td className="border border-slate-200 px-3 py-2">{children}</td>,
          a: ({ href, children }) => {
            if (href?.startsWith('doc:')) {
              const [chapterId, anchor] = href.slice(4).split('#');
              return (
                <a href={`#${anchor || chapterId}`} className="text-blue-600 hover:underline"
                  onClick={(e) => { e.preventDefault(); openDoc(chapterId, anchor); }}>
                  {children}
                </a>
              );
            }
            const external = !!href && /^https?:/.test(href);
            return (
              <a href={href} className="text-blue-600 hover:underline"
                target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const file = String(src ?? '').split('/').pop() ?? '';
            return <img src={`${assetBase}help-assets/${file}`} alt={alt ?? ''} className="my-3 max-w-full rounded-lg border border-slate-200" />;
          },
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
