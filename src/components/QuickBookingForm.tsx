"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

type PetType = "dog" | "cat";
type PetSize = "s" | "m" | "l";
type Pack = "basic" | "care" | "full";
type Addon = "none" | "deodorize" | "antiTick" | "teeth";

const basePrice: Record<PetType, Record<PetSize, number>> = {
  dog: { s: 98, m: 138, l: 168 },
  cat: { s: 118, m: 158, l: 198 },
};

const packMul: Record<Pack, number> = { basic: 1.0, care: 1.35, full: 2.05 };
const addonPrice: Record<Addon, number> = { none: 0, deodorize: 30, antiTick: 45, teeth: 60 };

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function ymd(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatCNY(n: number) {
  return `¥ ${Math.round(n)}`;
}

function packName(v: Pack) {
  return { basic: "基础洗护", care: "护理洗护", full: "全套造型" }[v];
}

function addonName(v: Addon) {
  return { none: "不加项", deodorize: "除臭净味", antiTick: "体表驱虫护理", teeth: "洁牙护理" }[v];
}

function validPhone(str: string) {
  const s = String(str || "").trim();
  if (!s) return false;
  if (/^1\\d{10}$/.test(s)) return true;
  return /^[+\\d][\\d\\s-]{6,19}$/.test(s);
}

export default function QuickBookingForm() {
  const [petType, setPetType] = useState<PetType>("dog");
  const [petSize, setPetSize] = useState<PetSize>("s");
  const [pack, setPack] = useState<Pack>("basic");
  const [addon, setAddon] = useState<Addon>("none");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(() => {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    return ymd(tomorrow);
  });
  const [note, setNote] = useState("");
  const [hint, setHint] = useState(
    "提交后会生成一段“预约信息”，可直接复制发给店员（微信/电话均可）。"
  );

  const [copyHint, setCopyHint] = useState("");

  const output = useLocalStorageText("bubblepaw_last_booking");

  const estimate = useMemo(() => {
    const b = basePrice[petType][petSize];
    return b * packMul[pack] + addonPrice[addon];
  }, [petType, petSize, pack, addon]);

  const estimateDesc = useMemo(() => {
    const t = petType === "dog" ? "狗狗" : "猫咪";
    const s = petSize === "s" ? "小型/短毛" : petSize === "m" ? "中型/中毛" : "大型/长毛";
    return `类型：${t}｜体型：${s}｜套餐：${packName(pack)}｜加项：${addonName(addon)}（到店评估为准）`;
  }, [petType, petSize, pack, addon]);

  function buildText() {
    const t = petType === "dog" ? "狗狗" : "猫咪";
    const s = petSize === "s" ? "小型/短毛" : petSize === "m" ? "中型/中毛" : "大型/长毛";
    const est = formatCNY(estimate);

    const lines = [
      "【宠物洗护预约】",
      `到店日期：${date || "未填写"}`,
      `宠物类型：${t}`,
      `体型/毛量：${s}`,
      `套餐：${packName(pack)}`,
      `加项：${addonName(addon)}`,
      `预估价格：${est}（到店评估为准）`,
      `联系电话：${phone.trim()}`,
      `备注：${note.trim() || "无"}`,
    ];
    return lines.join("\\n");
  }

  function reset() {
    setPetType("dog");
    setPetSize("s");
    setPack("basic");
    setAddon("none");
    setPhone("");
    setNote("");
    setCopyHint("");
    setHint("提交后会生成一段“预约信息”，可直接复制发给店员（微信/电话均可）。");
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    setDate(ymd(tomorrow));
  }

  async function copy() {
    const text = output.trim();
    if (!text) {
      setCopyHint("还没有生成预约文本。先在上方提交预约。");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopyHint("已复制到剪贴板。");
    } catch {
      setCopyHint("复制失败：请手动复制（Ctrl/Cmd + C）。");
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setCopyHint("");

    if (!validPhone(phone) || !date) {
      setHint("请先完善表单（手机号与日期为必填）。");
      return;
    }

    const text = buildText();
    setHint("已生成预约信息，可复制发送给店员确认。");

    try {
      localStorage.setItem("bubblepaw_last_booking", text);
      window.dispatchEvent(new Event("bubblepaw_storage"));
    } catch {}

    const target = document.getElementById("booking");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearOutput() {
    setCopyHint("");
    try {
      localStorage.removeItem("bubblepaw_last_booking");
      window.dispatchEvent(new Event("bubblepaw_storage"));
    } catch {}
  }

  return (
    <>
      <div className="side-title">
        <h2>快速预约</h2>
        <small>不保存敏感信息</small>
      </div>

      <form id="quickForm" onSubmit={submit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="petType">宠物类型</label>
            <select id="petType" value={petType} onChange={(e) => setPetType(e.target.value as PetType)}>
              <option value="dog">狗狗</option>
              <option value="cat">猫咪</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="petSize">体型/毛量</label>
            <select id="petSize" value={petSize} onChange={(e) => setPetSize(e.target.value as PetSize)}>
              <option value="s">小型/短毛</option>
              <option value="m">中型/中毛</option>
              <option value="l">大型/长毛</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="servicePack">选择套餐</label>
            <select id="servicePack" value={pack} onChange={(e) => setPack(e.target.value as Pack)}>
              <option value="basic">基础洗护</option>
              <option value="care">护理洗护</option>
              <option value="full">全套造型</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="addons">加项（可选）</label>
            <select id="addons" value={addon} onChange={(e) => setAddon(e.target.value as Addon)}>
              <option value="none">不加项</option>
              <option value="deodorize">除臭净味</option>
              <option value="antiTick">体表驱虫护理</option>
              <option value="teeth">洁牙护理</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="phone">手机号（用于回拨确认）</label>
            <input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              autoComplete="tel"
              placeholder="例如：13800000000"
              aria-invalid={phone ? !validPhone(phone) : undefined}
            />
          </div>
          <div className="field">
            <label htmlFor="date">到店日期</label>
            <input id="date" value={date} onChange={(e) => setDate(e.target.value)} type="date" min={ymd(new Date())} />
          </div>

          <div className="field full">
            <label htmlFor="note">备注（性格/过敏/结毛情况）</label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：怕吹风、皮肤敏感、耳朵需要重点清洁等"
            />
          </div>
        </div>

        <div className="estimate" role="status" aria-live="polite">
          <b>预估：{formatCNY(estimate)}</b>
          <small>{estimateDesc}</small>
        </div>

        <div className="hero-actions" style={{ marginTop: 12 }}>
          <button className="btn primary" type="submit">
            提交预约
          </button>
          <button className="btn" type="button" onClick={reset}>
            重置
          </button>
        </div>
        <div className="hint" aria-live="polite">
          {hint}
        </div>
      </form>

      <div id="booking" aria-label="预约信息输出区" style={{ marginTop: 16 }}>
        <div className="card reveal on">
          <div className="title">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 4.8h10c1.1 0 2 .9 2 2v12.4c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V6.8c0-1.1.9-2 2-2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M8.8 8.4h6.4M8.8 11.6h6.4M8.8 14.8h4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <h3>预约信息（可复制）</h3>
          </div>
          <p style={{ marginBottom: 10, color: "var(--muted2)" }}>
            说明：本页面不联网提交数据；仅在本地生成文本，保护隐私。
          </p>
          <div className="field">
            <label htmlFor="output">预约文本</label>
            <textarea id="output" readOnly value={output} placeholder="填写并提交快速预约后，这里会出现文本" />
          </div>
          <div className="hero-actions" style={{ marginTop: 12 }}>
            <button className="btn primary" type="button" onClick={copy}>
              复制文本
            </button>
            <button className="btn" type="button" onClick={clearOutput}>
              清空
            </button>
          </div>
          <div className="hint" aria-live="polite">
            {copyHint}
          </div>
        </div>
      </div>
    </>
  );
}

function useLocalStorageText(key: string) {
  const subscribe = (onStoreChange: () => void) => {
    const handler = () => onStoreChange();
    if (typeof window !== "undefined") {
      window.addEventListener("storage", handler);
      window.addEventListener("bubblepaw_storage", handler);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handler);
        window.removeEventListener("bubblepaw_storage", handler);
      }
    };
  };

  const getSnapshot = () => {
    if (typeof window === "undefined") return "";
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  };

  // Ensure SSR + hydration are stable.
  const getServerSnapshot = () => "";

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
