import Link from 'next/link';

export const metadata = { title: 'Không tìm thấy trang', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="oh">
      <main className="sec" style={{ padding: '120px 24px', textAlign: 'center' }}>
        <h1 className="h2">Không tìm thấy trang</h1>
        <p>Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
        <p>
          <Link className="btn" href="/">Về trang chủ</Link>
        </p>
      </main>
    </div>
  );
}
