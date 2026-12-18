'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const PHONE = '1800 646 466';
const TEL = 'tel:1800646466';

// Mobile: tap dials the hotline. Desktop/tablet: opens a popup showing the number.
export default function HeaderCta() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const onClick = (e) => {
    if (window.matchMedia('(max-width:720px)').matches) return; // let tel: dial
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <a className="hdr-cta" href={TEL} onClick={onClick}>
        <svg className="hdr-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" /></svg>
        Liên hệ tư vấn
      </a>
      {open && createPortal(
        <div className="phm-back" onClick={() => setOpen(false)}>
          <div className="phm" role="dialog" aria-modal="true" aria-label="Hotline tư vấn" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="phm-x" aria-label="Đóng" onClick={() => setOpen(false)}>×</button>
            <p className="phm-k">Hotline tư vấn</p>
            <a className="phm-num" href={TEL}>{PHONE}</a>
            <p className="phm-d">Đội ngũ OneHousing sẵn sàng hỗ trợ bạn mỗi ngày.</p>
            <a className="phm-call" href={TEL}>Gọi ngay</a>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
