'use client';
import { useEffect, useRef } from 'react';

// Desktop-only "ruler" scrollbar: a strip of tick marks on the right edge. Ticks grow around the
// current scroll position and around the mouse; click or drag the strip to scrub the page. The native scrollbar is hidden.
const GAP = 7;     // px between ticks
const W = 22;      // hit area / canvas width (CSS px)

export default function ScrollRuler() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)');
    const wide = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const html = document.documentElement;
    const ctx = cv.getContext('2d');
    let H = 0, dpr = 1, raf = 0, on = false;
    let target = 0, shown = 0;          // scroll marker (0..1)
    let mouseY = -999, mouseShown = -999, hover = 0, hoverT = 0, drag = false;

    const progress = () => {
      const max = html.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const my = shown * (H - 2) + 1;
      const n = Math.floor(H / GAP);
      for (let i = 0; i <= n; i++) {
        const y = i * GAP + 1;
        const a = (y - my) / 80;
        const near = Math.exp(-a * a);                       // bell around the scroll position
        const b = (y - mouseShown) / 70;
        const hov = Math.exp(-b * b) * hover;                // bell around the mouse
        const len = 4 + 9 * near + 9 * hov;
        const alpha = 0.22 + 0.5 * near + 0.3 * hov;
        ctx.fillStyle = `rgba(21,23,38,${Math.min(0.95, alpha)})`;
        ctx.fillRect(W - len, y, len, 1);
      }
      // marker: the active tick in brand blue
      ctx.fillStyle = '#0a4bff';
      ctx.fillRect(W - 22 + 4, Math.round(my), 18, 2);
    };
    const loop = () => {
      raf = 0;
      target = progress();
      shown += (target - shown) * (drag ? 0.6 : 0.2);
      mouseShown += (mouseY - mouseShown) * 0.25;
      hover += (hoverT - hover) * 0.18;
      draw();
      const busy = Math.abs(target - shown) > 0.0004 || Math.abs(mouseY - mouseShown) > 0.6 || Math.abs(hoverT - hover) > 0.01;
      if (busy) raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const scrubTo = (clientY) => {
      const max = html.scrollHeight - window.innerHeight;
      window.scrollTo({ top: Math.min(1, Math.max(0, clientY / H)) * max, behavior: 'instant' });
    };
    const down = (e) => { drag = true; cv.setPointerCapture(e.pointerId); html.classList.add('ruler-grabbing'); scrubTo(e.clientY); kick(); };
    const move = (e) => { mouseY = e.clientY; if (mouseShown < -500) mouseShown = mouseY; if (drag) scrubTo(e.clientY); kick(); };
    const up = () => { drag = false; html.classList.remove('ruler-grabbing'); kick(); };
    const enter = () => { hoverT = 1; kick(); };
    const leave = () => { if (!drag) { hoverT = 0; } kick(); };

    const enable = () => {
      const want = fine.matches && wide.matches;
      if (want === on) return;
      on = want;
      html.classList.toggle('has-ruler', on);
      cv.style.display = on ? 'block' : 'none';
      if (on) { size(); shown = progress(); kick(); }
    };
    const onResize = () => { if (on) { size(); kick(); } enable(); };

    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerenter', enter);
    cv.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(() => kick());
    ro.observe(document.body);
    enable();
    if (reduce) shown = target = progress();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', onResize);
      html.classList.remove('has-ruler', 'ruler-grabbing');
    };
  }, []);

  return <canvas ref={ref} className="scroll-ruler" aria-hidden="true" style={{ display: 'none' }} />;
}
