'use client';
// Cuộn mượt (Lenis) + hiệu ứng xuất hiện theo cuộn (GSAP ScrollTrigger) cho các thẻ phân khúc Masterise.
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Lenis: chỉ làm mượt cuộn chuột/bàn phím; cảm ứng giữ cuộn gốc (tránh lỗi iOS) ---
    let lenis;
    let tick;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // --- GSAP: từng thẻ phân khúc ---
    const ctx = gsap.context(() => {
      if (reduce) return;
      const rows = gsap.utils.toArray('.seg-row');
      if (!rows.length) return;
      const mm = gsap.matchMedia();
      mm.add({ wide: '(min-width: 1024px)', narrow: '(max-width: 1023px)' }, (c) => {
        const wide = c.conditions.wide;
        rows.forEach((row, i) => {
          const q = (s) => row.querySelector(s);
          const media = q('.seg-media');
          const img = q('.seg-media img');
          const name = q('.seg-name');
          const desc = q('.seg-desc');
          const tag = q('.seg-tag');
          const deco = q('.seg-deco');
          const side = i % 2 === 0 ? 1 : -1;

          // 1) Thẻ "mở ra" như tấm rèm: clip-path + scale, gắn với cuộn
          gsap.fromTo(
            row,
            { clipPath: 'inset(14% 7% 14% 7% round 72px)', scale: 0.94, yPercent: 4 },
            {
              clipPath: 'inset(0% 0% 0% 0% round ' + (wide ? 40 : 28) + 'px)',
              scale: 1,
              yPercent: 0,
              ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 38%', scrub: 0.6 }
            }
          );

          // 2) Ảnh vòm: "vẽ" từ dưới lên, rồi lia ngang bên trong khung vòm khi cuộn tiếp
          if (img) {
            gsap.fromTo(
              img,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 70%', end: 'top 25%', scrub: 0.8 }
              }
            );
            gsap.fromTo(
              img,
              { objectPosition: i % 2 === 0 ? '30% 50%' : '70% 50%' },
              {
                objectPosition: i % 2 === 0 ? '70% 50%' : '30% 50%',
                ease: 'none',
                scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true }
              }
            );
          }
          if (media) {
            gsap.fromTo(
              media,
              { '--fo': 0, x: 36 * side, y: 30 },
              {
                '--fo': 1,
                x: 0,
                y: 0,
                ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 62%', end: 'top 20%', scrub: 0.8 }
              }
            );
          }

          // 3) Chữ: tên → mô tả → quote lần lượt hiện (chạy một lần)
          const items = [name, desc, tag].filter(Boolean);
          gsap.fromTo(
            items,
            { y: 46, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              ease: 'power3.out',
              stagger: 0.14,
              scrollTrigger: { trigger: row, start: 'top 62%', toggleActions: 'play none none none' }
            }
          );

          // 4) Họa tiết nền trôi ngược chiều với ảnh
          if (deco) {
            gsap.fromTo(
              deco,
              { yPercent: 18 },
              { yPercent: -10, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } }
            );
          }
        });
      });

      // --- Card dự án: lần đầu cuộn tới, từng card "vẽ" lên từ dưới (clip-path), ảnh thu từ cận cảnh, chữ trượt vào ---
      const cards = gsap.utils.toArray('.hp-view .hp-row:first-child .hp-card');
      const view = document.querySelector('.hp-view');
      if (cards.length && view) {
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: 'power3.out' }
        });
        cards.forEach((card, i) => {
          const at = Math.min(i, 8) * 0.11;
          const img = card.querySelector('.hp-img');
          const tag = card.querySelector('.hp-tag');
          const info = card.querySelector('.hp-info');
          tl.fromTo(card, { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 70 }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: 1.15, clearProps: 'clipPath,transform' }, at);
          if (img) {
            img.style.transition = 'none';
            tl.fromTo(img, { scale: 1.4 }, { scale: 1, duration: 1.6, clearProps: 'transform', onComplete: () => { img.style.transition = ''; } }, at);
          }
          if (tag) tl.fromTo(tag, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.7, clearProps: 'transform,opacity,visibility' }, at + 0.55);
          if (info) tl.fromTo(info, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, clearProps: 'transform,opacity,visibility' }, at + 0.5);
        });
        ScrollTrigger.create({ trigger: view, start: 'top 82%', once: true, onEnter: () => tl.play() });
      }

      // --- Thẻ liên hệ: mở rộng từ viên thuốc nhỏ thành cả thẻ theo cuộn; tiêu đề "nở" từ mờ + giãn chữ; nút bật nảy; quầng sáng trôi ---
      const cta = document.querySelector('.cta-card');
      if (cta) {
        const title = cta.querySelector('.cta-title');
        const desc = cta.querySelector('.cta-desc');
        const btns = cta.querySelectorAll('.cta-btn');
        gsap.fromTo(
          cta,
          { clipPath: 'inset(24% 22% 24% 22% round 160px)', scale: 0.88 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 36px)',
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: cta, start: 'top 96%', end: 'top 36%', scrub: 0.7 }
          }
        );
        const tl = gsap.timeline({ scrollTrigger: { trigger: cta, start: 'top 58%', toggleActions: 'play none none none' } });
        if (title) tl.fromTo(title, { y: 56, autoAlpha: 0, filter: 'blur(18px)', letterSpacing: '0.07em' }, { y: 0, autoAlpha: 1, filter: 'blur(0px)', letterSpacing: '-0.025em', duration: 1.5, ease: 'power3.out', clearProps: 'filter' });
        if (desc) tl.fromTo(desc, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, '-=1');
        if (btns.length) tl.fromTo(btns, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1, ease: 'power1.out' }, '-=0.5');
        // quầng sáng trôi chậm, liên tục
        gsap.to(cta, { '--bx': '-70px', '--by': '46px', duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      }


    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 600);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
    };
  }, []);

  return null;
}
