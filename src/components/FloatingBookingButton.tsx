"use client";

import { usePathname, useRouter } from "next/navigation";

export default function FloatingBookingButton() {
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === "/";
  const onClick = () => {
    if (!isHome) {
      router.push("/#booking");
      return;
    }
    const el = document.getElementById("quickForm");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button className="fab" type="button" aria-label="立即预约，跳转到预约表单" onClick={onClick}>
      <b>预约</b>
      <span>一键到表单</span>
    </button>
  );
}

