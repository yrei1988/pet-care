export default function AboutSection() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>关于我们</h2>
            <p>把洗护做得更细：流程化、透明化、可沟通，是我们一直坚持的三件事。</p>
          </div>
        </div>

        <div className="grid cards">
          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 12.2c1.8-2.4 3.5-3.7 5-3.7s3.2 1.3 5 3.7c1.1 1.5.7 3.6-.8 4.6-1.1.8-2.6 1.7-4.2 1.7s-3.1-.9-4.2-1.7c-1.5-1-1.9-3.1-.8-4.6Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.7 7.6c.4-1.1 1.7-1.6 2.8-1.1 1 .5 1.4 1.7.9 2.8-.4 1.1-1.7 1.6-2.8 1.1-1-.5-1.4-1.7-.9-2.8Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <h3>低应激体验</h3>
            </div>
            <p>预约制分时段，减少排队与拥挤；操作中以安抚与分段休息为优先。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5 7.5h14v11H5v-11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path
                    d="M8 7.5V5.8c0-1 1-1.8 2.2-1.8h3.6C15 4 16 4.8 16 5.8v1.7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path d="M8 12.2h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8 15.2h5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3>流程化消毒</h3>
            </div>
            <p>工具与台面分区清洁，周期消毒；每只宠物结束后进行基础清洁与复位。</p>
          </article>

          <article className="card reveal on">
            <div className="title">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 4.5 20 9v6l-8 4.5L4 15V9l8-4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.7 11.5 11 13.7l4.5-4.7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>透明沟通</h3>
            </div>
            <p>到店评估后确认项目；如需增项或发现结毛严重，会先解释再征得同意。</p>
          </article>
        </div>
      </div>
    </section>
  );
}

