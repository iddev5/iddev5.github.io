import { useState } from "react";
// @ts-ignore
import IconLink from "../assets/icons/link.svg?react";
// @ts-ignore
import IconCheck from "../assets/icons/check.svg?react";

export default function CopyButton() {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      aria-label="Copy link to this post"
      title={copied ? "Copied" : "Copy link"}
      className="inline-flex size-6 items-center justify-center text-muted transition-colors hover:text-accent"
    >
      {copied ? (
        <IconCheck className="size-5 stroke-2" />
      ) : (
        <IconLink className="size-5 stroke-1" />
      )}
    </button>
  );
}
