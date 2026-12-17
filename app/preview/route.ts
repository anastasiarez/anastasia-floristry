import { NextResponse, type NextRequest } from "next/server";

/** Kept for old links: /preview redirects to the home page. */
export function GET(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url));
}
