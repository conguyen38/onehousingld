'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'oh-cookie-consent';

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch {}
    if (seen) return;
    // Show only after the opening screen has finished.
    const html = document.documentElement;
    let t;
    const show = () => { t = setTimeout(() => setOpen(true), 1200); };
    if (!html.classList.contains('pl-lock') && !html.classList.contains('pl-hide')) { show(); return () => clearTimeout(t); }
    const mo = new MutationObserver(() => {
      if (!html.classList.contains('pl-lock') && !html.classList.contains('pl-hide')) { mo.disconnect(); show(); }
    });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    return () => { mo.disconnect(); clearTimeout(t); };
  }, []);

  const save = (prefs) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...prefs, necessary: true, at: Date.now() }));
    } catch {}
    try {
      const g = (b) => (b ? 'granted' : 'denied');
      window.gtag?.('consent', 'update', { analytics_storage: g(prefs.analytics), ad_storage: g(prefs.marketing), ad_user_data: g(prefs.marketing), ad_personalization: g(prefs.marketing) });
    } catch {}
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="ck" role="dialog" aria-label="Cài đặt cookie">
      <h2 className="ck-title">Cài đặt cookie</h2>
      <p className="ck-text">
        Chúng tôi sử dụng cookie để mang lại trải nghiệm tốt nhất cho bạn, đồng thời phân tích hành vi truy cập để không ngừng cải thiện website.{' '}
        <Link href="/chinh-sach-bao-mat">Xem Chính sách bảo mật</Link>
      </p>
      {choosing && (
        <div className="ck-opts">
          <label className="ck-opt">
            <input type="checkbox" checked disabled />
            <span><b>Cần thiết</b> — luôn bật để website hoạt động.</span>
          </label>
          <label className="ck-opt">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span><b>Phân tích</b> — giúp chúng tôi hiểu cách bạn sử dụng website.</span>
          </label>
          <label className="ck-opt">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span><b>Tiếp thị</b> — hiển thị nội dung phù hợp với nhu cầu của bạn.</span>
          </label>
        </div>
      )}
      <div className="ck-btns">
        <button type="button" className="ck-btn" onClick={() => save({ analytics: false, marketing: false })}>Từ chối tất cả</button>
        {choosing ? (
          <button type="button" className="ck-btn" onClick={() => save({ analytics, marketing })}>Lưu lựa chọn</button>
        ) : (
          <button type="button" className="ck-btn" onClick={() => setChoosing(true)}>Tùy chọn</button>
        )}
        <button type="button" className="ck-btn ck-primary" onClick={() => save({ analytics: true, marketing: true })}>Chấp nhận tất cả</button>
      </div>
    </div>
  );
}
