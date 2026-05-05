export default function ServicesPage() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>服务项目</h2>
            <p>按宠物状态与主人习惯定制方案：先评估再操作，先确认再增项。</p>
          </div>
        </div>

        <div className="grid cards">
          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7.2 10.6c1.2-1.7 3-2.7 4.8-2.7s3.6 1 4.8 2.7c1.1 1.5.8 3.7-.8 4.8-1 .7-2.4 1.6-4 1.6s-3-.9-4-1.6c-1.6-1.1-2-3.3-.8-4.8Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M6.2 6.9c.5-1.1 1.7-1.6 2.8-1 .9.4 1.3 1.6.8 2.7-.5 1.1-1.7 1.6-2.8 1-.9-.4-1.3-1.6-.8-2.7Z" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M14.2 6.9c.5-1.1 1.7-1.6 2.8-1 .9.4 1.3 1.6.8 2.7-.5 1.1-1.7 1.6-2.8 1-.9-.4-1.3-1.6-.8-2.7Z" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <h3>基础洗护</h3>
            </div>
            <p>洗澡、吹干、梳毛、指甲、基础清洁；适合日常维持与轻微掉毛。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M6 12c3.5-4 8.5-4 12 0-3.5 4-8.5 4-12 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M12 9.6c1.4 0 2.4 1 2.4 2.4S13.4 14.4 12 14.4 9.6 13.4 9.6 12 10.6 9.6 12 9.6Z" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M7.5 16.8c1.2 1.3 2.8 2.2 4.5 2.2s3.3-.9 4.5-2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <h3>皮肤护理</h3>
            </div>
            <p>按肤质选择温和配方与护理步骤，搭配梳通结毛与舒缓吹毛流程。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 7h10v4c0 3.3-2.2 6.3-5 6.3S7 14.3 7 11V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 4.8h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8.2 19.3h7.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3>SPA 舒缓</h3>
            </div>
            <p>精油/泥膜/按摩（按需选择），适合季节换毛、皮肤干燥或压力较大宠物。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 6.5c2.6-1.2 5.4-1.2 8 0M7 9.5c3.2-1.4 6.8-1.4 10 0M6.5 12.7c3.6-1.6 7.4-1.6 11 0"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path d="M12 13.5v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M9.2 18.5h5.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3>造型修剪</h3>
            </div>
            <p>全身修剪、局部修整、脚底毛与面部整理；造型风格可沟通参考图。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 12.2c.5-2.6 2.6-4.5 5-4.5s4.5 1.9 5 4.5c.5 2.8-1.4 5.3-5 5.3s-5.5-2.5-5-5.3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9.2 11.8h.01M14.8 11.8h.01" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M10 14.3c.6.6 1.3.9 2 .9s1.4-.3 2-.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <h3>除臭净味</h3>
            </div>
            <p>针对汗腺、口周、耳部与肛周异味做清洁护理（先评估皮肤敏感情况）。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 3.6c3.9 2.4 6 5.4 6 8.8 0 4-2.7 7-6 7s-6-3-6-7c0-3.4 2.1-6.4 6-8.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9.5 12.2c.7 1.3 1.8 2.1 2.5 2.1s1.8-.8 2.5-2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M10 16.8h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3>体表护理</h3>
            </div>
            <p>体表驱虫护理建议配合环境清洁；特殊情况建议先咨询兽医后操作。</p>
          </article>
        </div>
      </div>
    </section>
  );
}

