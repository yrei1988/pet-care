import Link from "next/link";

function mapSearchUrl() {
  const shopName = "泡泡爪爪";
  const addr = "南京市秦淮区星海路8-1号一层";
  const q = encodeURIComponent(`${shopName} ${addr}`);
  return `https://uri.amap.com/search?keyword=${q}&city=${encodeURIComponent("南京")}`;
}

export default function ContactPage() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>联系与地址</h2>
            <p>欢迎到店前先预约。到店评估后确认项目与价格。</p>
          </div>
        </div>

        <div className="grid cards">
          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7.5 4.8h9c1.1 0 2 .9 2 2v10.4c0 1.1-.9 2-2 2h-9c-1.1 0-2-.9-2-2V6.8c0-1.1.9-2 2-2Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path d="M9 8.4h6M9 11.6h6M9 14.8h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3>联系方式</h3>
            </div>
            <p>
              电话：<a href="tel:4000000000">400-000-0000</a>
              <br />
              微信：bubblepaw
              <br />
              提示：预约后我们会回拨确认时间段与项目。
            </p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21s7-4.4 7-10.6C19 6.4 15.9 4 12 4S5 6.4 5 10.4C5 16.6 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 10.6c1.2 0 2.2 1 2.2 2.2S13.2 15 12 15s-2.2-1-2.2-2.2 1-2.2 2.2-2.2Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <h3>门店地址</h3>
            </div>
            <p>
              地址：南京市秦淮区星海路8-1号一层
              <br />
              导航：{" "}
              <a href={mapSearchUrl()} target="_blank" rel="noopener noreferrer">
                打开地图搜索
              </a>
              <br />
              停车：建议路侧临停（以实际为准），周末请预留找车位时间
            </p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M12 7.2v5l3.6 2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>营业时间</h3>
            </div>
            <p>
              周一至周日：09:30–20:30
              <br />
              预约建议：工作日更从容，周末请提前 1–2 天预约。
            </p>
          </article>
        </div>

        <div className="card reveal on" style={{ marginTop: 14 }}>
          <div className="title">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21s7-4.4 7-10.6C19 6.4 15.9 4 12 4S5 6.4 5 10.4C5 16.6 12 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 10.6c1.2 0 2.2 1 2.2 2.2S13.2 15 12 15s-2.2-1-2.2-2.2 1-2.2 2.2-2.2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
            <h3>位置示意图</h3>
          </div>
          <p style={{ marginBottom: 10, color: "var(--muted2)" }}>
            可爱清醒风示意（非导航地图）。点击上方“打开地图搜索”可跳转到地图 App/网页。
          </p>
          <div className="carousel" style={{ borderRadius: 22, overflow: "hidden", boxShadow: "none", borderColor: "var(--stroke)" }}>
            <div className="carousel-viewport" style={{ aspectRatio: "16 / 9" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/map/map-frogshop.png"
                alt="泡泡爪爪门店位置示意图：南京市秦淮区星海路8-1号一层"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>

        <div className="hint" style={{ marginTop: 12 }}>
          需要预约？回到 <Link href="/#booking">首页</Link>。
        </div>
      </div>
    </section>
  );
}

