'use client';
import { useState } from 'react';

// Card grid (3 per row) of market reports, with pagination past one page.
export default function ReportList({ items, perPage }) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const cur = Math.min(page, pages);
  const shown = items.slice((cur - 1) * perPage, cur * perPage);

  const go = (n) => {
    setPage(n);
    document.querySelector('.rp-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!items.length) return <p className="rp-empty">Các báo cáo thị trường đang được cập nhật. Vui lòng quay lại sau.</p>;

  return (
    <>
      <ul className="rp-grid">
        {shown.map((r) => (
          <li key={r.url + r.title}>
            <a className="rp-card" href={r.url} target="_blank" rel="noopener">
              {r.image ? <img className="rp-img" src={r.image} alt="" loading="lazy" /> : <span className="rp-img rp-ph" aria-hidden="true" />}
              <span className="rp-body">
                {(r.tag || r.date) && <span className="rp-meta">{[r.tag, r.date].filter(Boolean).join(' · ')}</span>}
                <span className="rp-title">{r.title}</span>
                <span className="rp-more">Xem báo cáo <i aria-hidden="true">→</i></span>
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
    </>
  );
}
