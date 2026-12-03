"use client";

import { useEffect, useRef, useState } from "react";

export function CopyTemplateButton({ template }: { template: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyTemplate() {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(template);
      setStatus("copied");
      resetTimer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button type="button" className="booking-button" onClick={copyTemplate} aria-live="polite">
        {status === "copied" ? "Copied!" : "Copy Template"}
      </button>
      {status === "error" && (
        <span role="status">Clipboard access is unavailable. Select the template above and copy it manually.</span>
      )}
    </>
  );
}
