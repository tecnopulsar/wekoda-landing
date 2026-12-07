import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isRetiredPlayerPackage(pathname: string): boolean {
  const path = pathname.toLowerCase();
  return (
    path === "/tizen/local" ||
    path === "/tizen/local/" ||
    path === "/tizen/localsssp_config.xml" ||
    path.startsWith("/tizen/local/")
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isRetiredPlayerPackage(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/demo";
    url.search = "";
    return NextResponse.redirect(url, 302);
  }
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = new URL(request.url);
    url.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/tizen/local",
    "/tizen/local/",
    "/tizen/local/:path*",
    "/tizen/localsssp_config.xml",
    "/((?!_next/static|_next/image|.*\\..*).*)",
  ],
};
