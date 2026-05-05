"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
};

const slides: Slide[] = [
  {
    src: "/imagegen/carousel-1-reception.png",
    alt: "门店前台与等待区：青蛙主题绿白配色，温暖木质与舒适座椅",
    title: "前台 & 等待区",
    subtitle: "温暖木质与绿色点缀，轻松不拥挤",
  },
  {
    src: "/imagegen/carousel-2-wash.png",
    alt: "洗护区：防滑地面、不锈钢洗护池、消毒与收纳区，青蛙主题绿色装饰",
    title: "洗护区",
    subtitle: "防滑地面 + 洗护池 + 消毒收纳，干净明亮",
  },
  {
    src: "/imagegen/carousel-3-groom.png",
    alt: "修剪与吹毛区：修剪台、吹风设备与工具墙，柔和灯光，青蛙主题点缀",
    title: "修剪 & 吹毛区",
    subtitle: "柔和灯光与工具墙，动线清晰更安心",
  },
];

export default function ShopCarousel() {
  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  const timerRef = useRef<number | null>(null);

  const goTo = (i: number, { user = false }: { user?: boolean } = {}) => {
    const n = slides.length;
    const next = (i + n) % n;
    setIndex(next);
    if (user) restartAuto();
  };

  const next = (user = false) => goTo(index + 1, { user });
  const prev = (user = false) => goTo(index - 1, { user });

  const stopAuto = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const startAuto = () => {
    stopAuto();
    if (reduceMotion) return;
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4200);
  };

  const restartAuto = () => startAuto();

  useEffect(() => {
    startAuto();
    return () => stopAuto();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Touch swipe via pointer events
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let active = false;
    let startX = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      active = true;
      startX = e.clientX;
      stopAuto();
    };
    const onUp = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) {
          next(true);
        } else {
          prev(true);
        }
      } else {
        restartAuto();
      }
    };
    const onCancel = () => {
      active = false;
      restartAuto();
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onCancel);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onCancel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="carousel reveal on" aria-label="门店环境轮播图">
      <div
        className="carousel-viewport"
        ref={viewportRef}
        onMouseEnter={stopAuto}
        onMouseLeave={startAuto}
        onFocusCapture={stopAuto}
        onBlurCapture={startAuto}
      >
        <div className="carousel-track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {slides.map((s, i) => (
            <figure className="slide" key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} width={2048} height={1152} />
              <figcaption className="cap">
                <div>
                  <b>{s.title}</b>
                  <small>{s.subtitle}</small>
                </div>
                <span className="badge" style={{ margin: 0 }}>
                  <span className="dot" aria-hidden="true" />
                  <span>区域 {i + 1} / {slides.length}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="carousel-controls" aria-hidden="false">
          <button className="car-btn" type="button" aria-label="上一张" onClick={() => prev(true)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button className="car-btn" type="button" aria-label="下一张" onClick={() => next(true)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>

        <div className="dots" role="tablist" aria-label="轮播分页">
          {slides.map((s, i) => (
            <button
              key={s.src}
              className="dotbtn"
              type="button"
              aria-label={`第 ${i + 1} 张`}
              aria-current={i === index}
              onClick={() => goTo(i, { user: true })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
