import { type NextRequest, NextResponse } from "next/server";
import { demoHost, previewCookie } from "./lib/vibe96";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const path = request.nextUrl.pathname;
  const canEmbed = request.headers.get("host") === demoHost &&
    (["/", "/login", "/privacy", "/terms", "/support", "/dashboard"].includes(path) ||
      path.startsWith("/dashboard/"));

  if (!canEmbed) {
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'");
    return response;
  }

  response.headers.set("Content-Security-Policy", "frame-ancestors https://vibe96.com");
  // Select a separate demo-only cookie jar for cross-site iframe navigation.
  if (request.headers.get("sec-fetch-dest") === "iframe") {
    response.cookies.set(previewCookie, "1", {
      httpOnly: true, secure: true, sameSite: "none", partitioned: true, path: "/",
    });
  }
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
