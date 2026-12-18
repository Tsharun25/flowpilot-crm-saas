import { cookies, headers } from "next/headers";
import { getServerSession, type NextAuthOptions } from "next-auth";
import { authOptions } from "./auth";
import { demoHost, previewCookie } from "./vibe96";

const options = {
  httpOnly: true, secure: true, sameSite: "none", partitioned: true, path: "/",
} as const;

// The marker selects a cookie namespace, never a user or permission.
const previewOptions: NextAuthOptions = {
  ...authOptions,
  providers: authOptions.providers.filter((provider) => provider.options?.id === "demo"),
  cookies: {
    sessionToken: { name: "__Host-fp-demo-session", options },
    csrfToken: { name: "__Host-fp-demo-csrf", options },
    callbackUrl: { name: "__Host-fp-demo-callback", options },
  },
};

export async function isPreviewRequest() {
  return (await headers()).get("host") === demoHost && (await cookies()).get(previewCookie)?.value === "1";
}

export async function requestAuthOptions() {
  return (await isPreviewRequest()) ? previewOptions : authOptions;
}

export async function getWorkspaceSession() {
  return getServerSession(await requestAuthOptions());
}
