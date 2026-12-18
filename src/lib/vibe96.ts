export const demoHost = "flowpilot-crm-saas.vercel.app";
export const demoScriptUrl = "https://vibe96.com/js/v96-demo.js";
export const previewCookie = "__Host-flowpilot-preview";

export function inDemoFrame() {
  return window.location.hostname === demoHost && window.parent !== window;
}

declare global {
  interface Window {
    Vibe96Demo?: {
      signedIn(role: string): void;
      signedOut(): void;
    };
  }
}

let pendingRole: string | undefined;

export function reportDemoLogin(role: string) {
  if (!inDemoFrame()) return;
  if (window.Vibe96Demo) {
    window.Vibe96Demo.signedIn(role);
  } else {
    pendingRole = role;
  }
}

export function onInsightsReady() {
  if (pendingRole) window.Vibe96Demo?.signedIn(pendingRole);
  pendingRole = undefined;
}

export function reportDemoLogout() {
  pendingRole = undefined;
  window.Vibe96Demo?.signedOut();
}
