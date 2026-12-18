"use client";

import { useEffect } from "react";
import { demoScriptUrl, inDemoFrame, onInsightsReady } from "@/lib/vibe96";

export default function DemoInsights() {
  useEffect(() => {
    if (!inDemoFrame()) return;
    if (window.Vibe96Demo) return onInsightsReady();

    // Reuse the landing page's deferred script. A framed deep link or reload
    // starts on a different page and needs its own copy.
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${demoScriptUrl}"]`);
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", onInsightsReady, { once: true });
    if (!existing) {
      script.src = demoScriptUrl;
      script.referrerPolicy = "no-referrer";
      document.body.appendChild(script);
    }
    return () => script.removeEventListener("load", onInsightsReady);
  }, []);

  return null;
}
