"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "northclaw-announcement-dismissed";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(sessionStorage.getItem(STORAGE_KEY) === "true");
  }, []);

  function handleDismiss() {
    setDismissed(true);
    sessionStorage.setItem(STORAGE_KEY, "true");
  }

  if (dismissed) return null;

  return (
    <div className="relative bg-red-600/10 border-b border-red-500/20 px-4 py-2 text-center">
      <p className="text-[12px] text-red-300">
        NorthClaw is now open source.{" "}
        <a
          href="https://github.com/ai-for-canadians/northclaw"
          target="_blank"
          rel="noopener"
          className="underline hover:text-white transition-colors font-medium"
        >
          Star us on GitHub →
        </a>
      </p>
      <button
        onClick={handleDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400/60 hover:text-white transition-colors text-sm"
        aria-label="Dismiss announcement"
      >
        ✕
      </button>
    </div>
  );
}
