"use client";

import { reportDemoLogout } from "@/lib/vibe96";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        const result = await signOut({ redirect: false, callbackUrl: "/login" });
        reportDemoLogout();
        window.location.assign(result.url);
      }}
      className="flow-button flow-button-outline shrink-0"
    >
      Logout
    </button>
  );
}
