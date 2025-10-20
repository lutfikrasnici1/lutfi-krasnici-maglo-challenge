import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

const PUBLIC_ROUTES = ["/auth/sign-in", "/auth/sign-up"];

function isTokenValid(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = jwt.decode(token) as JwtPayload | null;
    if (!decoded || !decoded.exp) return false;
    const isExpired = decoded.exp * 1000 < Date.now();
    return !isExpired;
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const { nextUrl, cookies } = request;
  const token = cookies.get("access_token")?.value;
  const pathname = nextUrl.pathname;

  const isPublic = PUBLIC_ROUTES.includes(pathname);
  const valid = isTokenValid(token);

  if (!isPublic && !valid) {
    const response = NextResponse.redirect(
      new URL("/auth/sign-in", request.url)
    );
    response.cookies.delete("access_token");
    return response;
  }

  if (isPublic && valid) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
