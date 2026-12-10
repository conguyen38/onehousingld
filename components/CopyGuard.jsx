'use client';
import { useEffect } from 'react';

// Chặn bôi đen / sao chép nội dung trang (trừ ô nhập liệu). Lưu ý: chỉ ngăn thao tác thông thường,
// không thể ngăn tuyệt đối việc lấy nội dung (xem mã nguồn, chụp màn hình...).
const editable = (t) => t instanceof Element && !!t.closest('input,textarea,select,[contenteditable="true"]');

export default function CopyGuard() {
  useEffect(() => {
    const stop = (e) => { if (!editable(e.target)) e.preventDefault(); };
    const key = (e) => {
      if (editable(e.target)) return;
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a'].includes(e.key.toLowerCase())) e.preventDefault();
    };
    const evs = ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'];
    evs.forEach((n) => document.addEventListener(n, stop));
    document.addEventListener('keydown', key);
    return () => {
      evs.forEach((n) => document.removeEventListener(n, stop));
      document.removeEventListener('keydown', key);
    };
  }, []);
  return null;
}
