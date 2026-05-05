export default function FaqPage() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>常见问题</h2>
            <p>把最常被问到的问题写在这里，减少信息差。</p>
          </div>
        </div>

        <div className="grid" style={{ gap: 12 }}>
          <details className="reveal on">
            <summary>
              <div className="q">
                <div>多久洗一次比较合适？</div>
                <span>建议</span>
              </div>
            </summary>
            <p>
              一般建议 2–4 周一次（视活动量、皮肤状态、季节与掉毛情况而定）。皮肤敏感或容易打结的宠物，更适合“护理洗护”并缩短间隔。
            </p>
          </details>

          <details className="reveal on">
            <summary>
              <div className="q">
                <div>猫咪可以洗吗？会不会应激？</div>
                <span>猫咪</span>
              </div>
            </summary>
            <p>
              可以。更推荐提前预约并说明性格与过往经历；猫咪洗护会尽量缩短流程与吹干时间，并在关键步骤进行安抚与分段休息。
            </p>
          </details>

          <details className="reveal on">
            <summary>
              <div className="q">
                <div>结毛严重怎么办？</div>
                <span>护理</span>
              </div>
            </summary>
            <p>
              轻度结毛可先梳通再洗护；重度结毛可能需要分区剃除或增加工时。我们会在开始前解释原因与风险，确认后再处理。
            </p>
          </details>

          <details className="reveal on">
            <summary>
              <div className="q">
                <div>价格为什么会有区间？</div>
                <span>计价</span>
              </div>
            </summary>
            <p>
              主要与体型、毛量、结毛程度、皮肤状态与配合度有关。为保证透明，会先评估再给到明确报价；如需增项也会先确认。
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

