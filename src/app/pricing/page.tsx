import Link from "next/link";

export default function PricingPage() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>价格套餐</h2>
            <p>按体型/毛量与结毛程度浮动，店内以评估为准；以下为常规区间，适合快速比较。</p>
          </div>
        </div>

        <div className="price-grid">
          <article className="plan reveal on">
            <h3>基础洗护</h3>
            <div className="sub">适合日常清洁：洗吹 + 梳毛 + 指甲 + 基础清洁</div>
            <div className="money">
              ¥ 88–168 <small>/次</small>
            </div>
            <ul className="list">
              <li>
                <span className="check" aria-hidden="true" />
                温和洗护流程
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                吹干后梳通蓬松
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                耳部与脚底基础清洁
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                到店评估结毛与皮肤
              </li>
            </ul>
          </article>

          <article className="plan featured reveal on">
            <h3>护理洗护（推荐）</h3>
            <div className="sub">适合皮肤敏感/季节换毛：护理步骤更完整，舒适度更高</div>
            <div className="money">
              ¥ 148–268 <small>/次</small>
            </div>
            <ul className="list">
              <li>
                <span className="check" aria-hidden="true" />
                按肤质选择护理配方
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                梳通结毛（轻度）
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                护毛素/精华护理
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                舒缓吹毛与护耳流程
              </li>
            </ul>
          </article>

          <article className="plan reveal on">
            <h3>全套造型</h3>
            <div className="sub">适合需要修剪造型：洗护 + 造型修剪 + 局部精修</div>
            <div className="money">
              ¥ 238–498 <small>/次</small>
            </div>
            <ul className="list">
              <li>
                <span className="check" aria-hidden="true" />
                造型沟通与风格建议
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                全身修剪与线条优化
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                脸部/脚掌/尾巴精修
              </li>
              <li>
                <span className="check" aria-hidden="true" />
                按需求加做 SPA
              </li>
            </ul>
          </article>
        </div>

        <div className="card reveal on" style={{ marginTop: 14 }}>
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
                  d="M9.2 12.2l2 2.1 3.6-4.1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>透明规则</h3>
          </div>
          <p>
            结毛较重、特殊皮肤护理、超大型犬猫等情况可能需要增加工时或护理项目；我们会在操作前说明原因与费用，确认后再开始。
          </p>
        </div>

        <div className="hint" style={{ marginTop: 12 }}>
          想直接预约？回到 <Link href="/#booking">首页预约表单</Link>。
        </div>
      </div>
    </section>
  );
}

