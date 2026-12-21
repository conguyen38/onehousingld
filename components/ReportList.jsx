'use client';
import { useMemo, useState } from 'react';

// Year filter (left) + card grid (3 per row) of market reports, with pagination past one page.
export default function ReportList({ items, perPage }) {
  const [year, setYear] = useState('all');
  const [page, setPage] = useState(1);

  const years = useMemo(() => {
    const c = new Map();
    items.forEach((r) => c.set(r.year, (c.get(r.year) || 0) + 1));
    return [...c.entries()].sort((a, b) => b[0] - a[0]);
  }, [items]);

  const list = year === 'all' ? items : items.filter((r) => r.year === year);
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * perPage, cur * perPage);

  const pick = (y) => { setYear(y); setPage(1); };
  const go = (n) => {
    setPage(n);
    document.querySelector('.rp-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!items.length) return <p className="rp-empty">Các báo cáo thị trường đang được cập nhật. Vui lòng quay lại sau.</p>;

  return (
    <div className="rp-layout">
      <aside className="rp-filter" aria-label="Lọc theo năm">
        <p className="rp-fh">Năm</p>
        <div className="rp-fl">
          <button type="button" className={'rp-fb' + (year === 'all' ? ' on' : '')} aria-pressed={year === 'all'} onClick={() => pick('all')}>
            Tất cả <em>{items.length}</em>
          </button>
          {years.map(([y, n]) => (
            <button key={y} type="button" className={'rp-fb' + (year === y ? ' on' : '')} aria-pressed={year === y} onClick={() => pick(y)}>
              {y} <em>{n}</em>
            </button>
          ))}
        </div>
      </aside>
      <div className="rp-main">
        <ul className="rp-grid">
          {shown.map((r) => (
            <li key={r.url + r.title}>
              <a className="rp-card" href={r.url} target="_blank" rel="noopener">
                {r.image ? <img className="rp-img" src={r.image} alt="" loading="lazy" /> : <span className="rp-img rp-ph" aria-hidden="true" />}
                <span className="rp-body">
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
      </div>
    </div>
  );
}
