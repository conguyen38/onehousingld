'use client';
// Client shell around the page markup: keeps the UI state (menus, tabs, sort, lightbox…)
// and turns page changes into real Next.js navigations so every page has its own URL.
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import View from './View';
import { computeVals } from '@/lib/legacy/logic';
import { DEFAULT_STATE, routeFor } from '@/lib/legacy/routes';

// Homepage scroll reveal ("Nâng tầm…" down to the footer): blocks below the fold fade up the first time they scroll into view.
// Each one animates once only: the keys are remembered at module level, so scrolling back up and down (or returning to
// the page later in the session) shows them as they are. Nothing is hidden before JS runs and nothing stays hidden.
const REVEAL_TARGETS = [
  ['#phan-khuc .segs-head', 0],
  ['#du-an-phan-phoi .hp-head', 0],
  
  ['.ftr .ftr-grid > *', 1], ['.ftr .ftr-bottom', 0]
];
const revealed = new Set();

export default function Site({ route }) {
  const router = useRouter();
  const [state, setLocal] = useState(() => ({ ...DEFAULT_STATE, ...route }));
  const setState = useCallback((patch) => setLocal((prev) => ({ ...prev, ...patch })), []);

  // A state change that lands on another page (project, article, segment…) becomes a navigation.
  const here = routeFor({ ...DEFAULT_STATE, ...route });
  const target = routeFor(state);
  useEffect(() => {
    if (target !== here) router.push(target);
  }, [target, here, router]);

  // Old links used hash routes (#/du-an/...): send them to the real path.
  useEffect(() => {
    const h = window.location.hash;
    if (h.indexOf('#/') === 0) router.replace(h.slice(1) || '/');
  }, [router]);

  // Hero title: the blue flash runs across each italic phrase as one band (see .hg .hw-i in legacy.css).
  useEffect(() => {
    const groups = document.querySelectorAll('.h2-title .hg');
    if (!groups.length) return;
    const measure = () => groups.forEach((g) => {
      const box = g.getBoundingClientRect();
      g.querySelectorAll('.hw-i').forEach((w) => {
        w.style.setProperty('--gw', box.width + 'px');
        w.style.setProperty('--gx', w.getBoundingClientRect().left - box.left + 'px');
      });
    });
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (!document.getElementById('phan-khuc')) return;
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const vh = window.innerHeight || 800;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        revealed.add(el.dataset.sr);
        el.classList.add('sr-in');
        setTimeout(() => { el.classList.remove('sr', 'sr-in'); el.removeAttribute('data-sr'); el.style.removeProperty('--d'); }, 1400);
      });
    }, { rootMargin: '0px 0px -2% 0px' });
    REVEAL_TARGETS.forEach(([selector, stagger]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        const key = selector + '#' + i;
        if (revealed.has(key)) return;
        if (el.dataset.sr) { io.observe(el); return; } // armed by an earlier run of this effect (dev double-mount)
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92) { revealed.add(key); return; } // already on screen (or above it): leave as is
        if (stagger) el.style.setProperty('--d', ((i % 3) * 0.1).toFixed(2) + 's');
        el.dataset.sr = key;
        el.classList.add('sr');
        io.observe(el);
      });
    });
    return () => io.disconnect();
  }, []);

  // Hero image strip: auto-scroll bằng scrollLeft (animation transform trên lớp rộng ~29.000px làm Safari iOS không chạy / giật).
  useEffect(() => {
    const el = document.querySelector('.hero2 .h2-mq');
    const set = el && el.querySelector('.mq-set');
    if (!el || !set) return;
    let raf = 0, last = 0, pos = 0, paused = false, timer = 0;
    const speed = () => (window.innerWidth <= 720 ? 35 : 43); // px/giây (như tốc độ cũ)
    const hold = () => { paused = true; clearTimeout(timer); };
    const release = () => { clearTimeout(timer); timer = setTimeout(() => { pos = el.scrollLeft; paused = false; }, 2500); };
    const onScroll = () => {
      const w = set.offsetWidth;
      // Không đoán "người dùng cuộn" từ sự kiện scroll (WebKit gộp sự kiện nên đoán sai, làm slider tự dừng liên tục).
      if (el.scrollLeft >= w) el.scrollLeft -= w;
      else if (paused && el.scrollLeft <= 0) el.scrollLeft += w;
    };
    const tick = (t) => {
      const dt = last ? Math.min(t - last, 64) / 1000 : 0;
      last = t;
      if (!paused) {
        const w = set.offsetWidth;
        pos += speed() * dt;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('touchend', release, { passive: true });
    el.addEventListener('touchcancel', release, { passive: true });
    el.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('touchend', release);
      el.removeEventListener('touchcancel', release);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Homepage: the header floats over the hero, then comes back as a sticky bar once the first section has scrolled past.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const hdr = document.querySelector('.hdr');
      if (!hdr) return;
      const hero = document.querySelector('.hero2');
      const stage = hero && hero.querySelector('.hero-stage');
      const limit = hero ? ((stage && stage.offsetHeight) || window.innerHeight) : Infinity;
      const stuck = hdr.classList.contains('hdr-stuck') && hdr.classList.contains('hdr-show');
      // small hysteresis so it never flickers around the threshold
      const next = stuck ? window.scrollY > limit - 80 : window.scrollY > limit;
      if (next === stuck) return;
      clearTimeout(hdr._hdrT);
      if (next) {
        // mount hidden (above the viewport), then slide in on the next frames so the transition really runs
        hdr.classList.remove('hdr-out');
        hdr.classList.add('hdr-stuck');
        void hdr.offsetHeight;
        requestAnimationFrame(() => requestAnimationFrame(() => hdr.classList.add('hdr-show')));
      } else {
        hdr.classList.add('hdr-out');
        hdr.classList.remove('hdr-show');
        hdr._hdrT = setTimeout(() => hdr.classList.remove('hdr-stuck', 'hdr-out'), 420);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Recede the hero as the projects section slides over it.
  useEffect(() => {
    const hero = document.querySelector('.hero2');
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = hero.querySelector('.hero-stage');
    const calcTarget = () => {
      const stageH = (stage && stage.offsetHeight) || window.innerHeight || 1;
      return Math.min(1, Math.max(0, window.scrollY / stageH));
    };

    let position = window.scrollY;
    let goal = position;
    let progress = calcTarget();
    let frame = 0;
    let last = 0;
    const paint = () => {
      hero.style.setProperty('--sheet-progress', progress.toFixed(4));
      if (stage) stage.style.visibility = calcTarget() >= 1 ? 'hidden' : '';
    };
    const tick = (now) => {
      frame = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      if (Math.abs(goal - position) > 0.4) {
        position += (goal - position) * (1 - Math.exp(-dt * 6));
        window.scrollTo({ top: position, behavior: 'instant' });
      } else if (position !== goal) {
        position = goal;
        window.scrollTo({ top: position, behavior: 'instant' });
      }
      const target = calcTarget();
      progress += (target - progress) * (1 - Math.exp(-dt * 4));
      if (Math.abs(target - progress) < 0.0005) progress = target;
      paint();
      if (position !== goal || progress !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const onScroll = () => {
      if (Math.abs(window.scrollY - position) > 2) position = goal = window.scrollY;
      wake();
    };
    const cancelWheel = () => { position = goal = window.scrollY; };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('touchstart', cancelWheel, { passive: true });
    window.addEventListener('pointerdown', cancelWheel, { passive: true });
    window.addEventListener('keydown', cancelWheel);
    return () => {
      cancelAnimationFrame(frame);
      if (stage) stage.style.visibility = '';
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('touchstart', cancelWheel);
      window.removeEventListener('pointerdown', cancelWheel);
      window.removeEventListener('keydown', cancelWheel);
    };
  }, [here]);

  return <View v={computeVals(state, setState)} />;
}
