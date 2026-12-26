// SEO for the four pages of the site: <title>, meta description, canonical path and structured data (JSON-LD).
// Edit titles / descriptions here; layout.tsx holds the site-wide defaults and lib/org-ld.json the organisation graph.
import { SITE_URL } from './site';
import { HP_PROJECTS } from './home-projects';

const HOTLINE = '1800 646 466';

const crumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path }))
});

const page = (type, path, name, description, extra = {}) => ({
  '@type': type,
  '@id': SITE_URL + path + '#webpage',
  url: SITE_URL + path,
  name,
  description,
  inLanguage: 'vi-VN',
  isPartOf: { '@id': SITE_URL + '/#website' },
  about: { '@id': SITE_URL + '/#organization' },
  ...extra
});

const HOME_TITLE = 'OneHousing | Nhà phân phối Top 1 BĐS Masterise Homes';
const HOME_DESC =
  'OneHousing phân phối chính thức các dự án Masterise Homes: Branded Residences, LUMIÈRE Series, Masteri Collection tại Hà Nội và TP.HCM. Tư vấn miễn phí, hotline ' + HOTLINE + '.';
const CONTACT_TITLE = 'Liên hệ OneHousing | Hotline ' + HOTLINE;
const CONTACT_DESC =
  'Liên hệ OneHousing qua hotline ' + HOTLINE + ', email cskh@onehousing.vn hoặc đến văn phòng tại Hà Nội và TP.HCM để được tư vấn dự án Masterise Homes, chính sách bán hàng và giải pháp tài chính.';
const PRIVACY_TITLE = 'Chính sách bảo mật | OneHousing';
const PRIVACY_DESC = 'Chính sách bảo mật thông tin khách hàng của OneHousing: cách thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân khi bạn truy cập website và sử dụng dịch vụ.';
const TERMS_TITLE = 'Điều khoản sử dụng | OneHousing';
const TERMS_DESC = 'Điều khoản sử dụng website và dịch vụ của OneHousing dành cho người dùng và khách hàng: quyền, trách nhiệm và các lưu ý khi sử dụng thông tin trên website.';

const REPORTS_TITLE = 'Báo cáo thị trường bất động sản Việt Nam | OneHousing';
const REPORTS_DESC =
  'Báo cáo thị trường bất động sản Việt Nam cập nhật theo quý: căn hộ sơ cấp, thứ cấp, thổ cư tại Hà Nội và TP.HCM, từ 2023 đến 2026. Xem và tải PDF.';

const SURVEY_TITLE = 'Khảo sát nhu cầu bất động sản 2026 | OneHousing';
const SURVEY_DESC =
  'Tham gia khảo sát đánh giá thị trường và nhu cầu bất động sản của OneHousing, chỉ 5 – 7 phút. Nhận voucher OneU trị giá 200.000 đồng cho bài khảo sát hợp lệ.';

const SEO = {
  '/': {
    title: HOME_TITLE,
    description: HOME_DESC,
    priority: 1,
    ld: [
      page('WebPage', '/', HOME_TITLE, HOME_DESC, {
        mainEntity: {
          '@type': 'ItemList',
          name: 'Các dự án đang được phân phối',
          numberOfItems: HP_PROJECTS.length,
          itemListElement: HP_PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name }))
        }
      }),
      crumb([['Trang chủ', '/']])
    ]
  },
  '/lien-he': {
    title: CONTACT_TITLE,
    description: CONTACT_DESC,
    priority: 0.6,
    ld: [page('ContactPage', '/lien-he', CONTACT_TITLE, CONTACT_DESC), crumb([['Trang chủ', '/'], ['Liên hệ', '/lien-he']])]
  },
  '/bao-cao-thi-truong': {
    title: REPORTS_TITLE,
    description: REPORTS_DESC,
    priority: 0.5,
    ld: [page('CollectionPage', '/bao-cao-thi-truong', REPORTS_TITLE, REPORTS_DESC), crumb([['Trang chủ', '/'], ['Báo cáo thị trường', '/bao-cao-thi-truong']])]
  },
  '/khao-sat': {
    title: SURVEY_TITLE,
    description: SURVEY_DESC,
    priority: 0.3,
    ld: [page('WebPage', '/khao-sat', SURVEY_TITLE, SURVEY_DESC), crumb([['Trang chủ', '/'], ['Khảo sát nhu cầu bất động sản', '/khao-sat']])]
  },
  '/chinh-sach-bao-mat': {
    title: PRIVACY_TITLE,
    description: PRIVACY_DESC,
    priority: 0.2,
    ld: [page('WebPage', '/chinh-sach-bao-mat', PRIVACY_TITLE, PRIVACY_DESC), crumb([['Trang chủ', '/'], ['Chính sách bảo mật', '/chinh-sach-bao-mat']])]
  },
  '/dieu-khoan': {
    title: TERMS_TITLE,
    description: TERMS_DESC,
    priority: 0.2,
    ld: [page('WebPage', '/dieu-khoan', TERMS_TITLE, TERMS_DESC), crumb([['Trang chủ', '/'], ['Điều khoản sử dụng', '/dieu-khoan']])]
  }
};

export const SITE_TITLE = HOME_TITLE;
export const SITE_DESCRIPTION = HOME_DESC;
export const seoFor = (path) => {
  const p = SEO[path];
  return p ? { title: p.title, description: p.description, ld: { '@context': 'https://schema.org', '@graph': p.ld } } : null;
};
export const allPaths = () => Object.keys(SEO).map((path) => ({ path, priority: SEO[path].priority }));
