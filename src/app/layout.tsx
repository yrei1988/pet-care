import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingBookingButton from "@/components/FloatingBookingButton";

export const metadata: Metadata = {
  title: "泡泡爪爪｜宠物洗护店",
  description: "泡泡爪爪宠物洗护店｜服务项目、价格套餐、在线预约、门店信息与常见问题。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="skip" href="#main">
          跳到主要内容
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <FloatingBookingButton />
        <SiteFooter />
      </body>
    </html>
  );
}
