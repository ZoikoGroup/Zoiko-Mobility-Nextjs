"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

const labels: Record<Status, string> = {
  idle: "Copy corporate description",
  copied: "Copied",
  failed: "Copy failed",
};

export default function CopyDescriptionButton({ text }: { text: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      // navigator.clipboard is undefined outside secure contexts, which also lands in the catch.
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-[44px] min-w-[248px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[#3A2E68] bg-[#FFFFFF] px-[22px] text-[15px] font-semibold leading-[24px] text-[#3A2E68]"
      >
        {labels[status]}
      </button>
      <span role="status" className="sr-only">
        {status === "idle" ? "" : labels[status]}
      </span>
    </>
  );
}
