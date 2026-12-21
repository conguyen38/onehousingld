'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const SV = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const ICON_VALUATION = (
  <svg {...SV}><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="M12 9.8v5.4M13.8 11.2c-.4-.6-1-.8-1.8-.8-1 0-1.7.5-1.7 1.2 0 1.8 3.5.8 3.5 2.6 0 .7-.8 1.3-1.8 1.3-.8 0-1.5-.3-1.9-.9" /></svg>
);
const ICON_REPORT = (
  <svg {...SV}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 17v-3M12 17v-5M15 17v-2" /></svg>
);
const ICON_PHONE = (
  <svg {...SV}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
);

// Mobile-only hamburger: a small dropdown card under the button; the button itself turns into the close (X).
export default function HeaderMenu({ links }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={'hm-root' + (open ? ' open' : '')}>
      {open && <div className="hm-back" onClick={close} aria-hidden="true" />}
      <button type="button" className="hdr-burger" aria-label={open ? 'Đóng menu' : 'Mở menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>
      {open && (
        <nav className="hm-panel" aria-label="Menu">
          {links.map((l) =>
            l.internal
              ? <Link key={l.label} className="hm-link" href={l.href} onClick={close}><span className="hm-ic">{ICON_REPORT}</span>{l.label}</Link>
              : <a key={l.label} className="hm-link" href={l.href} target="_blank" rel="noopener" onClick={close}><span className="hm-ic">{ICON_VALUATION}</span>{l.label}</a>
          )}
          <a className="hm-cta" href="tel:1800646466" onClick={close}>{ICON_PHONE}Liên hệ tư vấn</a>

        </nav>
      )}
    </div>
  );
}
