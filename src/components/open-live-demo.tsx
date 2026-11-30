"use client";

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
      {failed && <p role="alert" className="flow-form-error">The workspace could not open. <a className="underline" href="/login">Try the demo login</a></p>}
    </div>
  );
}
