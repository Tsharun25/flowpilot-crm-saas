"use client";

import { inDemoFrame, reportDemoLogin } from "@/lib/vibe96";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OpenLiveDemo() {
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const [failed, setFailed] = useState(false);

  async function openWorkspace() {
    setOpening(true);
    setFailed(false);
    try {
      if (!(await getSession())) {
        const result = await signIn("demo", { role: "OWNER", redirect: false });
        if (!result?.ok || result.error) throw new Error("Demo unavailable");
        if (inDemoFrame() && !(await getSession())?.user) throw new Error("Preview session unavailable");
        reportDemoLogin("OWNER");
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setFailed(true);
      setOpening(false);
    }
  }

  return (
    <div>
      <button type="button" className="flow-button" onClick={openWorkspace} disabled={opening}>
        {opening ? "Opening workspace…" : "Live Demo"}
      </button>
      {failed && <p role="alert" className="flow-form-error">The workspace could not open. <a className="underline" href="/login" target="_blank" rel="noopener">Open demo login in a new tab</a></p>}
    </div>
  );
}
