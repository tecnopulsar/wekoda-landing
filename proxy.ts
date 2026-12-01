import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isTizenManifest(pathname: string): boolean {
  const path = pathname.toLowerCase();
  return (
    path === "/tizen/local" ||
    path === "/tizen/local/" ||
    path === "/tizen/localsssp_config.xml" ||
    (path.startsWith("/tizen/local/") &&
      path.endsWith("/sssp_config.xml") &&
      path !== "/tizen/local/sssp_config.xml")
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isTizenManifest(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/tizen/local/sssp_config.xml";
    return NextResponse.rewrite(url);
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
    "/tizen/localsssp_config.xml",
    "/((?!_next/static|_next/image|.*\\..*).*)",
  ],
};
