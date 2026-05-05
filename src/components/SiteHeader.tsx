"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

function NavLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      style={isActive ? { color: "var(--text)", background: "var(--card)", borderColor: "var(--stroke)" } : undefined}
    >
      {children}
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  const openStateTitle = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `今日（${yyyy}-${mm}-${dd}）营业时间示例`;
  }, []);

  return (
    <header>
      <div className="wrap topbar" role="navigation" aria-label="主导航">
        <Link className="brand" href="/" aria-label="泡泡爪爪宠物洗护店，返回首页">
          <span className="logo" aria-hidden="true" />
          <span>
            <strong>泡泡爪爪</strong>
            <small>宠物洗护 · 修剪 · SPA</small>
          </span>
        </Link>

        <nav aria-label="页面导航">
          <NavLink href="/services">服务</NavLink>
          <NavLink href="/pricing">价格</NavLink>
          <NavLink href="/gallery">环境</NavLink>
          <NavLink href="/faq">FAQ</NavLink>
          <NavLink href="/contact">联系</NavLink>
        </nav>

        <div className="bar-actions">
          <div className="pill" aria-label="今日营业信息" title={openStateTitle}>
            <span>营业</span>
            <b>09:30–20:30</b>
          </div>
          <Link className="btn primary" href="/#booking">
            立即预约
          </Link>
          <button
            className="btn ghost hamburger"
            type="button"
            aria-expanded={open}
            aria-controls="mobileNav"
            onClick={() => setOpen((v) => !v)}
          >
            菜单
          </button>
        </div>
      </div>

      <div className="wrap mobile-nav" id="mobileNav" style={{ display: open ? "block" : "none" }}>
        <NavLink href="/services" onNavigate={() => setOpen(false)}>
          服务项目
        </NavLink>
        <NavLink href="/pricing" onNavigate={() => setOpen(false)}>
          价格套餐
        </NavLink>
        <NavLink href="/gallery" onNavigate={() => setOpen(false)}>
          门店环境
        </NavLink>
        <NavLink href="/faq" onNavigate={() => setOpen(false)}>
          常见问题
        </NavLink>
        <NavLink href="/contact" onNavigate={() => setOpen(false)}>
          联系与地址
        </NavLink>
      </div>
    </header>
  );
}

