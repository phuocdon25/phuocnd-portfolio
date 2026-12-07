"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// key={pathname} → mỗi khi đổi đường dẫn, div được remount, animation
// entrance chạy lại một cách chắc chắn (không phụ thuộc template remount).
export default function RouteAnimate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-page-in">
      {children}
    </div>
  );
}
