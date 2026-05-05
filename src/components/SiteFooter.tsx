export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap foot">
        <strong>泡泡爪爪 · 宠物洗护店</strong>
        <small>
          免责声明：本页面为“示例站点”。如需上线，请替换为真实电话、地址、营业执照信息，并补充隐私政策与用户协议（若收集任何用户数据）。
        </small>
        <div className="cols">
          <div className="card" style={{ boxShadow: "none" }}>
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 4.5c3.9 2.4 6 5.4 6 8.8 0 4-2.7 7-6 7s-6-3-6-7c0-3.4 2.1-6.4 6-8.8Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.6 12.2c.6 1.2 1.6 2 2.4 2s1.8-.8 2.4-2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>小贴士</h3>
            </div>
            <p>到店前可先梳理结毛；带上零食有助于安抚（如无过敏禁忌）。</p>
          </div>
          <div className="card" style={{ boxShadow: "none" }}>
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 7.5h12v11H6v-11Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.2 4.8h7.6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.2 12.2h7.6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>预约建议</h3>
            </div>
            <p>周末名额紧张，建议提前预约；猫咪建议选择安静时段。</p>
          </div>
          <div className="card" style={{ boxShadow: "none" }}>
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3.8l7 3.7v9l-7 3.7-7-3.7v-9l7-3.7Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12.2h6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 9.2v6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>可定制</h3>
            </div>
            <p>需要换配色、加真实照片、加地图/评价/小程序跳转？告诉我你的素材即可。</p>
          </div>
        </div>
        <small>© {new Date().getFullYear()} BubblePaw Grooming. All rights reserved.</small>
      </div>
    </footer>
  );
}

