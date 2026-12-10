'use client';
// Homepage strip of the projects OneHousing distributes: region tabs (Tất cả / Miền Bắc / Miền Trung / Miền Nam),
// newest first inside each region, a segment tag on every card. Cards are not links on purpose.
// When the cards do not fit the width the strip runs on its own as a seamless marquee (pauses on hover, no arrows);
// with only a few cards it stays still.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { HP_TITLE, HP_REGIONS, HP_REGION_OF, HP_EMPTY, HP_TIERS, HP_PROJECTS } from '@/lib/home-projects';

const REGION_ORDER = { bac: 0, trung: 1, nam: 2 };
const SECONDS_PER_CARD = 5;

export default function HomeProjects({ items = HP_PROJECTS }) {
  const [region, setRegion] = useState('all');
  const [run, setRun] = useState(false);
  const [touch, setTouch] = useState(false); // điện thoại/máy cảm ứng: cuộn gốc + snap, không ghi scrollLeft từng khung hình (iOS bị bóng ma)
  const view = useRef(null);

  // Tabs only for regions that have projects (Miền Trung comes back by itself once one is added).
  const tabs = useMemo(() => HP_REGIONS.filter((r) => r.key === 'all' || (items || []).some((p) => (HP_REGION_OF[p.st] || 'bac') === r.key)), [items]);

  const list = useMemo(() => {
    const rows = (items || []).map((p) => ({ ...p, region: HP_REGION_OF[p.st] || 'bac' }));
    return rows
      .filter((p) => region === 'all' || p.region === region)
      .sort((a, b) => REGION_ORDER[a.region] - REGION_ORDER[b.region] || b.ts - a.ts || a.name.localeCompare(b.name, 'vi'));
  }, [items, region]);

  // Run only when one pass of cards is wider than the window (the strip bleeds to both edges).
  useLayoutEffect(() => {
    const measure = () => {
      const el = view.current;
      const card = el && el.querySelector('.hp-card');
      if (!card) return setRun(false);
      const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 24;
      const need = list.length * (card.offsetWidth + gap);
      const avail = document.documentElement.clientWidth;
      const isTouch = window.matchMedia('(hover:none)').matches;
      setTouch(isTouch);
      setRun(!isTouch && need > avail + 1);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [list]);

  // Auto-scroll bằng scrollLeft (thay cho animation transform trên một lớp rộng >16.000px, làm Safari iOS giật và vẽ lỗi).
  // Tạm dừng khi chạm / rê chuột / cuộn tay, tự chạy lại sau 1,5s; vuốt ngang vẫn dùng bình thường.
  useEffect(() => {
    const el = view.current;
    if (!run || !el) return;
    const row = el.querySelector('.hp-row');
    if (!row) return;
    let raf = 0, last = 0, pos = el.scrollLeft, paused = false, timer = 0;
    const speed = () => row.offsetWidth / (list.length * SECONDS_PER_CARD); // px/giây
    const hold = () => { paused = true; clearTimeout(timer); };
    const release = (ms = 1500) => { clearTimeout(timer); timer = setTimeout(() => { pos = el.scrollLeft; paused = false; }, ms); };
    const onScroll = () => {
      const w = row.offsetWidth;
      // Không đoán "người dùng cuộn" từ sự kiện scroll (WebKit gộp sự kiện nên đoán sai, làm slider tự dừng liên tục).
      if (el.scrollLeft >= w) el.scrollLeft -= w;
      else if (paused && el.scrollLeft <= 0) el.scrollLeft += w;
    };
    const tick = (t) => {
      const dt = last ? Math.min(t - last, 64) / 1000 : 0;
      last = t;
      if (!paused) {
        const w = row.offsetWidth;
        pos += speed() * dt;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const canHover = window.matchMedia('(hover:hover)').matches;
    const enter = () => canHover && hold();
    const leave = () => canHover && release(0);
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('touchend', () => release(), { passive: true });
    el.addEventListener('touchcancel', () => release(), { passive: true });
    el.addEventListener('wheel', () => { hold(); release(); }, { passive: true });
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    el.addEventListener('scroll', onScroll, { passive: true });
    // Chuột: giữ và kéo ngang để xem card (đang rê chuột thì slider đã tạm dừng; rời chuột mới chạy lại).
    let lastX = 0, dragging = false;
    const down = (e) => { if (e.button !== 0) return; dragging = true; lastX = e.clientX; hold(); el.classList.add('dragging'); };
    const move = (e) => { if (!dragging) return; el.scrollLeft -= e.clientX - lastX; lastX = e.clientX; pos = el.scrollLeft; };
    const up = () => { if (!dragging) return; dragging = false; el.classList.remove('dragging'); pos = el.scrollLeft; };
    const noDrag = (e) => e.preventDefault();
    if (window.matchMedia('(hover:hover)').matches) {
      el.addEventListener('mousedown', down);
      el.addEventListener('dragstart', noDrag);
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('mouseenter', enter);
      el.removeEventListener('mouseleave', leave);
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('mousedown', down);
      el.removeEventListener('dragstart', noDrag);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      el.classList.remove('dragging');
    };
  }, [run, list]);

  // Máy cảm ứng: tự chuyển từng card bằng cuộn mượt gốc của trình duyệt; chạm/vuốt thì dừng, 4s sau chạy lại.
  useEffect(() => {
    const el = view.current;
    if (!touch || !el) return;
    let timer = 0, idle = 0, busy = false;
    const next = () => {
      if (busy) return;
      const cs = [...el.querySelectorAll('.hp-card')];
      if (cs.length < 2) return;
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const cur = cs.findIndex((c) => c.offsetLeft - pad >= el.scrollLeft - 8);
      const i = cur < 0 ? cs.length - 1 : cur;
      if (i >= cs.length - 1 || el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollTo({ left: cs[i + 1].offsetLeft - pad, behavior: 'smooth' });
    };
    const start = () => { clearInterval(timer); timer = setInterval(next, 3500); };
    const hold = () => { busy = true; clearInterval(timer); clearTimeout(idle); };
    const release = () => { clearTimeout(idle); idle = setTimeout(() => { busy = false; start(); }, 4000); };
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('touchend', release, { passive: true });
    el.addEventListener('touchcancel', release, { passive: true });
    start();
    return () => {
      clearInterval(timer);
      clearTimeout(idle);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('touchend', release);
      el.removeEventListener('touchcancel', release);
    };
  }, [touch, list]);

  const cards = (copy) =>
    list.map((p) => {
      const tier = HP_TIERS[p.tier] || HP_TIERS.masteri;
      return (
        <article key={copy + p.id} className="hp-card">
          <img className="hp-img" src={p.img} width={680} height={816} decoding="async" alt={copy ? '' : p.name} loading="lazy" />
          <span className="hp-tag" style={{ background: tier.color }}>{tier.label}</span>
          <div className="hp-info">
            <h3>{p.name}</h3>
            <p>{p.city}</p>
          </div>
        </article>
      );
    });

  return (
    <section id="du-an-phan-phoi" className="hp">
      <div className="wrap">
        <div className="hp-head">
          <h2 className="h2 hp-title">{HP_TITLE}</h2>
          <div className="hp-tabs" role="tablist" aria-label="Khu vực">
            {tabs.map((r) => (
              <button key={r.key} type="button" role="tab" aria-selected={region === r.key} className={region === r.key ? 'hp-tab on' : 'hp-tab'} onClick={() => setRegion(r.key)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>
        {list.length ? (
          <div className="hp-view" ref={view}>
            <div key={region} className={run ? 'hp-track run' : touch ? 'hp-track snap' : 'hp-track'}>
              <div className="hp-row">{cards('')}</div>
              {run && <div className="hp-row" aria-hidden="true">{cards('dup-')}</div>}
            </div>
          </div>
        ) : (
          <p className="hp-empty">{HP_EMPTY}</p>
        )}
      </div>
    </section>
  );
}
