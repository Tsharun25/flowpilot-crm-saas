import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { requestAuthOptions } from "@/lib/preview-auth";

async function handler(request: NextRequest, context: { params: Promise<{ nextauth: string[] }> }) {
  return NextAuth(request, context, await requestAuthOptions());
}

export { handler as GET, handler as POST };
