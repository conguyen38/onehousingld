# OneHousing – Landing

Landing page OneHousing (Next.js App Router, sinh tĩnh lúc build, mỗi URL trả về HTML đầy đủ kèm title, meta description, canonical, Open Graph và JSON-LD riêng).

## Chạy

```
npm install
npm run dev          # http://localhost:3000
npm run build        # build production
npm start            # chạy bản đã build
```

Tên miền cho canonical / sitemap / JSON-LD: biến `NEXT_PUBLIC_SITE_URL` (mặc định `https://onehousing.vn`).

## Trang

| Trang | URL |
| --- | --- |
| Landing | `/` |
| Liên hệ | `/lien-he` |
| Chính sách bảo mật | `/chinh-sach-bao-mat` |
| Điều khoản sử dụng | `/dieu-khoan` |
| SEO | `/sitemap.xml`, `/robots.txt` |

## Cấu trúc

- `app/layout.tsx` : font (next/font), metadata mặc định, JSON-LD tổ chức.
- `app/*/page.tsx` : route của từng trang (metadata lấy từ `lib/seo-data.js`).
- `components/View.jsx` : markup của 4 trang. `components/Site.jsx` : trạng thái client, điều hướng, hiệu ứng hiện nội dung khi cuộn.
- `components/HomeProjects.jsx` : slider "Các dự án đang được phân phối". `components/Year.jsx` : năm ở footer, tự cập nhật.
- `lib/seo-data.js` : title, description, JSON-LD từng trang. `lib/site.ts` : domain, ảnh chia sẻ (`public/og-image.jpg`). `lib/org-ld.json` : thông tin tổ chức.
- `lib/home-projects.js`, `segments.js`, `partners.js`, `story.js`, `press.js`, `hero-gallery.js` : nội dung các section trang chủ.
- `app/legacy.css`, `app/globals.css` : CSS.
