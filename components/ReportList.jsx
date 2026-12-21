'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// "Mới" tag lasts 90 days from the release date (evaluated in the browser so it expires without a rebuild).
const NEW_DAYS = 90;
function isFresh(iso, now) {
  if (!iso || !now) return false;
  const age = (now - new Date(iso + 'T00:00:00').getTime()) / 86400000;
  return age >= 0 && age <= NEW_DAYS;
}

function fmtDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

// Year filter (left) + card grid (3 per row) of market reports, with pagination past one page.
export default function ReportList({ items, perPage }) {
  const [year, setYear] = useState('all');
  const [page, setPage] = useState(1);
  const [sheet, setSheet] = useState(false);
  const [inView, setInView] = useState(false);
  const layoutRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(null);
  useEffect(() => { setMounted(true); setNow(Date.now()); }, []);

  const years = useMemo(() => {
    const c = new Map();
    items.forEach((r) => c.set(r.year, (c.get(r.year) || 0) + 1));
    return [...c.entries()].sort((a, b) => b[0] - a[0]);
  }, [items]);

  const list = year === 'all' ? items : items.filter((r) => r.year === year);
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * perPage, cur * perPage);

  const pick = (y) => { setYear(y); setPage(1); setSheet(false); };

  // Mobile filter button: only while the list is on screen; sheet closes on Esc.
  useEffect(() => {
    const el = layoutRef.current;
    if (!el || !window.IntersectionObserver) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e) => { if (e.key === 'Escape') setSheet(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sheet]);
  const go = (n) => {
    setPage(n);
    document.querySelector('.rp-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!items.length) return <p className="rp-empty">Các báo cáo thị trường đang được cập nhật. Vui lòng quay lại sau.</p>;

  return (
    <div className="rp-layout" ref={layoutRef}>
      <aside className="rp-filter" aria-label="Lọc theo năm">
        <p className="rp-fh">Năm</p>
        <div className="rp-fl">
          <button type="button" className={'rp-fb' + (year === 'all' ? ' on' : '')} aria-pressed={year === 'all'} onClick={() => pick('all')}>
            Tất cả
          </button>
          {years.map(([y]) => (
            <button key={y} type="button" className={'rp-fb' + (year === y ? ' on' : '')} aria-pressed={year === y} onClick={() => pick(y)}>
              {y}
            </button>
          ))}
        </div>
      </aside>
      <div className="rp-main">
      <div className="rp-bar">
        <p className="rp-total"><b>{list.length}</b> báo cáo{year !== 'all' ? ` năm ${year}` : ''}</p>
      <button type="button" className="rp-fab" aria-haspopup="dialog" aria-expanded={sheet} onClick={() => setSheet(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" /></svg>
        Lọc theo năm{year !== 'all' ? ': ' + year : ''}
      </button>
      </div>
        <ul className="rp-grid">
          {shown.map((r) => (
            <li key={r.url + r.title}>
              <a className="rp-card" href={r.url} target="_blank" rel="noopener">
                <span className="rp-body">
                  <span className="rp-left">
                    <span className="rp-trow">
                      <span className="rp-title">{r.title}</span>
                      {isFresh(r.date, now) && <span className="rp-new">Mới</span>}
                    </span>
                    {r.date && <time className="rp-date" dateTime={r.date}>Cập nhật {fmtDate(r.date)}</time>}
                  </span>
                  <span className="rp-more">Xem báo cáo<svg className="rp-ext" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {pages > 1 && (
          <nav className="rp-pg" aria-label="Phân trang">
            <button type="button" className="rp-pb" disabled={cur === 1} onClick={() => go(cur - 1)} aria-label="Trang trước">‹</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" className={'rp-pb' + (n === cur ? ' on' : '')} aria-current={n === cur ? 'page' : undefined} onClick={() => go(n)}>{n}</button>
            ))}
            <button type="button" className="rp-pb" disabled={cur === pages} onClick={() => go(cur + 1)} aria-label="Trang sau">›</button>
          </nav>
        )}
      </div>
      {mounted && createPortal(
        <>
      {sheet && (
        <div className="rp-sheet-back" onClick={() => setSheet(false)}>
          <div className="rp-sheet" role="dialog" aria-label="Lọc theo năm" onClick={(e) => e.stopPropagation()}>
            <p className="rp-sheet-h">Lọc theo năm</p>
            <button type="button" className={'rp-sb' + (year === 'all' ? ' on' : '')} onClick={() => pick('all')}>Tất cả</button>
            {years.map(([y]) => (<button key={y} type="button" className={'rp-sb' + (year === y ? ' on' : '')} onClick={() => pick(y)}>{y}</button>))}
          </div>
        </div>
      )}
        </>,
        document.body
      )}
    </div>
  );
}
