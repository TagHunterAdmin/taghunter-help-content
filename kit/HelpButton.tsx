import { HelpCircle } from 'lucide-react';
import { useHelp } from './HelpProvider';
import { kitLabel } from './strings';

/**
 * Screen/section-level help. Place in a header to open the docs at that screen's chapter.
 *
 *   <HelpButton chapter="launching-a-game" label="Help" />
 */
export function HelpButton(props: {
  chapter: string;
  anchor?: string;
  label?: string;
  className?: string;
}): JSX.Element {
  const { chapter, anchor, label, className } = props;
  const { openDoc, lang } = useHelp();
  return (
    <button
      type="button"
      title={kitLabel(lang, 'openHelpForScreen')}
      onClick={() => openDoc(chapter, anchor)}
      className={`inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 ${className ?? ''}`}
    >
      <HelpCircle className="w-4 h-4" />
      {label && <span>{label}</span>}
    </button>
  );
}
