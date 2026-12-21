'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

// Opening screen: plain white sheet with a transparent house-shaped window at the bottom (the page shows through it).
// The window rises in, then we zoom through it until it fills the screen and the page takes over.
const HOUSE = (cx, cy, h) => {
  const w = (h * 100) / 120;
  const x0 = cx - w / 2, x1 = cx + w / 2, top = cy - h / 2, bot = cy + h / 2, sh = top + h * 0.25;
  const r = h * 0.02;
  const P = [[cx, top], [x1, sh], [x1, bot], [x0, bot], [x0, sh]];
  // polygon with softly rounded corners: cut each corner r short along both edges and join with a quadratic curve
  let d = '';
  P.forEach((p, i) => {
    const pr = P[(i + P.length - 1) % P.length], nx = P[(i + 1) % P.length];
    const u = (q) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const a = u(pr), c = u(nx);
    d += (i ? 'L' : 'M') + (p[0] + a[0] * r) + ' ' + (p[1] + a[1] * r) + 'Q' + p[0] + ' ' + p[1] + ' ' + (p[0] + c[0] * r) + ' ' + (p[1] + c[1] * r);
  });
  return d + 'Z';
};

export default function Preloader() {
  const root = useRef(null);
  // The opening screen belongs to the homepage only, and only when the visit starts there.
  const onHome = useRef(usePathname() === '/').current;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const q = (s) => el.querySelector(s);
    const done = () => { el.style.display = 'none'; html.classList.remove('pl-lock', 'pl-hide'); };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: done }); return; }

    html.classList.add('pl-lock', 'pl-hide');
    window.scrollTo(0, 0);
    // scroll is blocked in JS (not with overflow:hidden) so the scrollbar track stays and the layout never shifts
    const stop = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
    const keep = () => { if (window.scrollY) window.scrollTo(0, 0); };
    const keys = (e) => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home'].includes(e.key)) stop(e); };
    window.addEventListener('wheel', stop, { passive: false, capture: true });
    window.addEventListener('touchmove', stop, { passive: false, capture: true });
    window.addEventListener('keydown', keys, true);
    window.addEventListener('scroll', keep);
    const unlock = () => {
      window.removeEventListener('wheel', stop, true); window.removeEventListener('touchmove', stop, true);
      window.removeEventListener('keydown', keys, true); window.removeEventListener('scroll', keep);
    };

    const W = document.documentElement.clientWidth, H = window.innerHeight;
    const hh = Math.min(H * 0.46, W * 0.8 * 1.2, 520);
    const cx = W / 2, cy = H - hh / 2 - H * 0.07;
    const d = HOUSE(cx, cy, hh);
    const svg = q('svg.pl-cover');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    ['.pl-mask-rect', '.pl-cover-rect'].forEach((s) => { q(s).setAttribute('width', W); q(s).setAttribute('height', H); });
    const hole = q('.pl-hole');
    hole.setAttribute('d', d);
    el.classList.add('pl-open'); // swap the plain white div for the masked SVG sheet (identical look)

    // scale at which the house window covers the whole viewport (roof slope 0.6, walls at +-0.4167h)
    const big = Math.max((2 * (cy + 0.6 * cx)) / hh, (2 * cx * 1.2) / hh, (2 * (H - cy)) / hh) * 1.12;

    const loaded = new Promise((res) => {
      if (document.readyState === 'complete') res();
      else { window.addEventListener('load', res, { once: true }); setTimeout(res, 4500); }
    });

    const ctx = gsap.context(() => {
      gsap.set(hole, { svgOrigin: `${cx} ${cy}`, transformOrigin: '50% 50%' });
      gsap.set(hole, { scale: 0, y: 70 });
      // the page text stays hidden while we look through the house; it fades in once we are inside
      gsap.fromTo(q('.pl-logo'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
      gsap.set('.hero-stage', { scale: 1.18, transformOrigin: '50% 50%' });
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.to(hole, { scale: 1, y: 0, duration: 1.5 }, 0.1)
        .to('.hero-stage', { scale: 1.1, duration: 1.8 }, 0.1);

      Promise.all([loaded, new Promise((r) => setTimeout(r, 1900))]).then(() => {
        html.classList.remove('pl-lock');
        unlock();
        const ex = gsap.timeline({ defaults: { ease: 'power4.inOut' }, onComplete: done });
        ex.to(q('.pl-logo'), { autoAlpha: 0, y: -10, duration: 0.5, ease: 'power2.in' }, 0)
          .call(() => html.classList.remove('pl-hide'), null, 0.8)
          .to(hole, { scale: big, duration: 1.9 }, 0)
          .to('.hero-stage', { scale: 1, duration: 1.9, clearProps: 'transform' }, 0);
      });
    }, el);

    return () => { ctx.revert(); unlock(); html.classList.remove('pl-lock', 'pl-hide'); };
  }, []);

  if (!onHome) return null;
  return (
    <div className="pl" ref={root} aria-hidden="true">
      <svg className="pl-cover" preserveAspectRatio="none">
        <defs>
          <mask id="pl-mask" maskUnits="userSpaceOnUse">
            <rect className="pl-mask-rect" x="0" y="0" fill="#fff" />
            <path className="pl-hole" fill="#000" />
          </mask>
        </defs>
        <rect className="pl-cover-rect" x="0" y="0" fill="#fff" mask="url(#pl-mask)" />
      </svg>
      <img className="pl-logo" src="/img/inl_ca66e55f.svg" alt="" />
    </div>
  );
}
