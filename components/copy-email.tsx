"use client";

import { useEffect, useState } from "react";

/** Copies the address to the clipboard and confirms it in place. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  // Reset the label after a moment; cleared if the button unmounts first.
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. insecure context): the mailto link still works.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-sm border border-reel/40 px-3 py-1.5 text-sm font-medium text-reel transition-colors hover:border-cel hover:text-cel"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
