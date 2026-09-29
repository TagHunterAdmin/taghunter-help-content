import { HelpCircle } from 'lucide-react';
import { Popover } from './Popover';
import { useHelp } from './HelpProvider';
import { resolveTopic } from '../index';
import { kitLabel } from './strings';

/**
 * Field-level help. Renders a small "?" that opens a popover with the topic's blurb
 * plus a deep link into the matching chapter. Unknown topics render nothing (warns in dev).
 *
 *   <HelpDot topic="launch.reuse-cards" />
 */
export function HelpDot(props: { topic: string; align?: 'left' | 'right'; className?: string }): JSX.Element | null {
  const { topic, align, className } = props;
  const { openDoc, lang } = useHelp();
  const entry = resolveTopic(topic, lang);

  if (!entry) {
    if (import.meta.env.DEV) console.warn(`[help] <HelpDot topic="${topic}"> has no matching topic in the corpus`);
    return null;
  }

  return (
    <Popover
      align={align}
      trigger={(open) => (
        <button
          type="button"
          aria-label={kitLabel(lang, 'help')}
          className={`inline-flex items-center justify-center text-slate-400 hover:text-slate-600 align-middle
            ${open ? 'text-slate-600' : ''} ${className ?? ''}`}
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      )}
    >
      {(close) => (
        <div className="w-64">
          <p className="text-sm text-slate-700 leading-snug whitespace-pre-line">{entry.blurb}</p>
          <button
            type="button"
            onClick={() => { close(); openDoc(entry.chapterId, entry.anchor); }}
            className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            {kitLabel(lang, 'openFullDocs')}
          </button>
        </div>
      )}
    </Popover>
  );
}
