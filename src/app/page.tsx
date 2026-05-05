import Link from "next/link";
import QuickBookingForm from "@/components/QuickBookingForm";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div className="hero-card reveal on">
            <div className="badge">
              <span className="dot" aria-hidden="true" />
              <span>一次洗护，干净到发光；一次修剪，舒服到想撒欢</span>
            </div>

            <h1>
              把“洗护”做成一件
              <br />
              让宠物安心的事
            </h1>
            <p className="lead">
              泡泡爪爪专注犬猫日常洗护与精细修剪：预约制分时段、独立消毒流程、舒缓吹毛与皮肤护理。更少等待，更少应激，更安心。
            </p>

            <div className="hero-actions">
              <Link className="btn primary" href="/#booking">
                10 秒在线预约
              </Link>
              <Link className="btn" href="/pricing">
                先看价格
              </Link>
              <Link className="btn ghost" href="/contact">
                地址与营业时间
              </Link>
            </div>

            <div className="kpis" aria-label="门店亮点">
              <div className="kpi">
                <b>独立洗护位</b>
                <span>分区操作，交叉感染风险更低</span>
              </div>
              <div className="kpi">
                <b>温和配方</b>
                <span>按肤质选择洗护产品与护理</span>
              </div>
              <div className="kpi">
                <b>全程可沟通</b>
                <span>到店评估后确认项目与价格</span>
              </div>
              <div className="kpi">
                <b>明码标价</b>
                <span>套餐清晰，增项先确认再执行</span>
              </div>
            </div>
          </div>

          <aside className="hero-side reveal on" aria-label="快速预约与价格预估">
            <QuickBookingForm />
          </aside>
        </div>
      </div>
      <AboutSection />
    </>
  );
}
