"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { inDemoFrame, onInsightsReady } from "@/lib/vibe96";

const subscribe = () => () => {};

export default function DemoInsights() {
  const framed = useSyncExternalStore(subscribe, inDemoFrame, () => false);
  return framed ? (
    <Script src="https://vibe96.com/js/v96-demo.js" defer onReady={onInsightsReady} />
  ) : null;
}
