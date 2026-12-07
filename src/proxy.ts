import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "./i18n/config";

function detectLocale(req: NextRequest): string {
  // Ưu tiên cookie người dùng đã chọn
  const cookie = req.cookies.get("locale")?.value;
  if (cookie && (locales as readonly string[]).includes(cookie)) return cookie;

  // Rồi tới Accept-Language của trình duyệt
  const accept = req.headers.get("accept-language") ?? "";
  if (accept.toLowerCase().startsWith("vi")) return "vi";
  if (accept.toLowerCase().startsWith("en")) return "en";

  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Đã có locale ở đầu path thì cho qua
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return NextResponse.next();

  // Chưa có → redirect sang locale phù hợp
  const locale = detectLocale(req);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Bỏ qua file tĩnh, _next, api
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
