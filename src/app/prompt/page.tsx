"use client";

import React, { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";
import { MASTER_PROMPT_TEXT } from "@/data/masterPrompt";
import { StatusBadge } from "@/components/StatusBadge";

export default function PromptPage() {
  const [copied, setCopied] = useState(false);
  const charCount = MASTER_PROMPT_TEXT.length;
  const wordCount = MASTER_PROMPT_TEXT.trim().split(/\s+/).length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROMPT_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="EXECUTED MASTER PROMPT" tone="cyan" />
            <StatusBadge
              label={`${charCount.toLocaleString()} chars · ${wordCount.toLocaleString()} words`}
              tone="slate"
            />
            <StatusBadge label="READ-ONLY VERBATIM" tone="emerald" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <FileCode2 className="w-7 h-7 text-cyan-400" />
            Executed Master Prompt Viewer
          </h1>
          <p className="text-sm text-slate-400">
            Exact verbatim Master Prompt stored in{" "}
            <code className="text-cyan-300">src/data/masterPrompt.ts</code> used to engineer, verify, and deploy ComplianceShield AI.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold shrink-0 cursor-pointer transition"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied to Clipboard
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Prompt
            </>
          )}
        </button>
      </section>

      <section className="cs-card overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900/70 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>src/data/masterPrompt.ts</span>
          <span>{MASTER_PROMPT_TEXT.split("\n").length} lines</span>
        </div>
        <pre className="p-5 text-xs font-mono text-slate-200 leading-relaxed overflow-x-auto whitespace-pre-wrap break-words max-h-[75vh] overflow-y-auto bg-[#070c18]">
          {MASTER_PROMPT_TEXT}
        </pre>
      </section>
    </div>
  );
}
