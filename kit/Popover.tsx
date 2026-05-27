import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * Click-to-open popover (touch-safe — no hover). Dismisses on outside click or Esc.
 * `children` is a render-prop receiving a `close()` callback.
 */
export function Popover(props: {
  trigger: (open: boolean) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: 'left' | 'right';
}): JSX.Element {
  const { trigger, children, align = 'left' } = props;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline-flex">
      <span onClick={() => setOpen((o) => !o)}>{trigger(open)}</span>
      {open && (
        <div
          role="dialog"
          className={`absolute top-full mt-1 z-[100] ${align === 'right' ? 'right-0' : 'left-0'}
            rounded-lg border border-slate-200 bg-white shadow-xl p-3`}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </span>
  );
}
