'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';

// Mobile-only hamburger menu (hidden on wider screens via CSS).
export default function HeaderMenu({ links, tel }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <button type="button" className="hdr-burger" aria-label={open ? 'Đóng menu' : 'Mở menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>
      {open && createPortal(
        <div className="hm" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="hm-x" aria-label="Đóng menu" onClick={() => setOpen(false)}>×</button>
          <nav className="hm-nav">
            {links.map((l) => (
              l.internal
                ? <Link key={l.label} className="hm-link" href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
                : <a key={l.label} className="hm-link" href={l.href} target="_blank" rel="noopener" onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a className="hm-cta" href={tel} onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" /></svg>
              Liên hệ tư vấn
            </a>
          </nav>
        </div>,
        document.body
      )}
    </>
  );
}
