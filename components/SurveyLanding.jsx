// Minimal survey landing (/khao-sat): no header/footer/links, so visitors only have one way forward — the survey form.
export const SURVEY_URL = 'https://survey.alchemer.com/s3/9138457/KH-DEMAND-QUARTERLY-ONLINE';

const SV = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export default function SurveyLanding() {
  return (
    <div className="pg sv-solo">
      <div className="sv-wrap">
        <img className="sv-logo" src="/img/inl_ca66e55f.svg" alt="OneHousing" />
        <div className="sv-panel">
          <h1>Khảo sát nhu cầu bất động sản 2026</h1>
          <p className="sv-lead">
            OneHousing trân trọng kính mời Anh/Chị tham gia chương trình khảo sát đánh giá về thị trường và nhu cầu bất động sản của khách hàng.
          </p>
          <ul className="sv-list">
            <li>
              <span className="sv-ic"><svg {...SV} width="22" height="22"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9.5 3h5" /></svg></span>
              <p><b>Thời gian thực hiện:</b> Khoảng 5 – 7 phút</p>
            </li>
            <li>
              <span className="sv-ic"><svg {...SV} width="22" height="22"><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M5 12v8h14v-8M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5" /></svg></span>
              <p><b>Quà cảm ơn:</b> <b className="sv-hl">Voucher OneU trị giá 200.000 đồng</b> dành cho bài khảo sát hoàn thành hợp lệ và đáp ứng thể lệ chương trình.</p>
            </li>
            <li>
              <span className="sv-ic"><svg {...SV} width="22" height="22"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg></span>
              <p>Thông tin của Anh/Chị sẽ được bảo mật và chỉ sử dụng cho mục đích nghiên cứu và xác thực trả thưởng.</p>
            </li>
          </ul>
          <a className="sv-btn" href={SURVEY_URL}>
            Bắt đầu làm khảo sát
            <svg {...SV} width="20" height="20" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
