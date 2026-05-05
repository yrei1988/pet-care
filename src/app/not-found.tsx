import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="wrap">
        <div className="card reveal on">
          <div className="title">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M9.2 9.2h.01M14.8 9.2h.01"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M9.5 15c.8-.9 1.7-1.4 2.5-1.4s1.7.5 2.5 1.4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>页面不存在</h3>
          </div>
          <p>你访问的页面不存在或已被移动。</p>
          <div className="hero-actions" style={{ marginTop: 12 }}>
            <Link className="btn primary" href="/">
              回到首页
            </Link>
            <Link className="btn" href="/contact">
              联系我们
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

