import React, { useState } from 'react';
import { AlertCircle, Check, Copy, BookOpen, ListChecks, Lightbulb } from 'lucide-react';
import { StandardCalcOutput } from '../../types/math';

interface ResultPanelProps {
  result: StandardCalcOutput | null;
  error: string | null;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ result, error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.primaryValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  if (error) {
    return (
      <div
        role="alert"
        className="mt-6 rounded-xl border border-red-300 bg-red-50/90 p-4 text-red-900 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-200"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <p className="font-display text-sm font-semibold">Input Validation Error</p>
            <p className="mt-0.5 text-sm leading-relaxed">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-[#DFE5F2] bg-[#F5F7FF]/70 p-6 text-center dark:border-slate-700/70 dark:bg-[#0B1020]/50">
        <p className="text-sm text-[#64708A] dark:text-slate-400">
          Enter values above and click <span className="font-semibold text-[#312E81] dark:text-indigo-300">Calculate</span> to see the exact result, formula, and step-by-step breakdown.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {/* Primary Result Box */}
      <div className="rounded-xl border border-[#2563EB]/30 bg-gradient-to-br from-[#312E81]/[0.04] via-[#2563EB]/[0.03] to-[#F5B82E]/[0.06] p-5 dark:border-indigo-500/35 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              {result.primaryLabel}
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-[#18213B] tabular-nums sm:text-3xl dark:text-white">
              {result.primaryValue}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFE5F2] bg-white px-3 py-1.5 text-xs font-medium text-[#18213B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-400"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Result</span>
              </>
            )}
          </button>
        </div>

        {result.secondaryMetrics && result.secondaryMetrics.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#DFE5F2]/80 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
            {result.secondaryMetrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-white/80 px-3.5 py-2.5 dark:bg-[#0B1020]/60"
              >
                <p className="text-xs text-[#64708A] dark:text-slate-400">{m.label}</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[#18213B] tabular-nums dark:text-slate-100">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Formula Used */}
      <div className="rounded-xl border border-[#DFE5F2] bg-[#F5F7FF]/70 p-4 dark:border-slate-800 dark:bg-[#0B1020]/70">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
          <BookOpen className="h-4 w-4 text-[#F5B82E]" />
          <span>Formula Used</span>
        </div>
        <p className="mt-2 font-mono text-sm font-medium text-[#18213B] dark:text-slate-200">
          {result.formulaUsed}
        </p>
      </div>

      {/* Step-by-Step Breakdown */}
      {result.steps.length > 0 && (
        <div className="rounded-xl border border-[#DFE5F2] bg-white p-4 dark:border-slate-800 dark:bg-[#0B1020]/40">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
            <ListChecks className="h-4 w-4 text-[#2563EB] dark:text-blue-400" />
            <span>Step-by-Step Solution</span>
          </div>
          <ol className="mt-3 space-y-2.5">
            {result.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#312E81]/10 font-mono text-xs font-semibold text-[#312E81] dark:bg-indigo-500/20 dark:text-indigo-300">
                  {i + 1}
                </span>
                <div>
                  <span className="font-semibold text-[#18213B] dark:text-slate-100">{step.label}: </span>
                  <span className="font-mono text-[13px] text-[#64708A] dark:text-slate-300">{step.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Explanation */}
      <div className="rounded-xl border border-[#DFE5F2] bg-amber-50/40 p-4 dark:border-slate-800 dark:bg-amber-950/15">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" />
          <p className="text-sm leading-relaxed text-[#18213B] dark:text-slate-200">
            <span className="font-semibold">Interpretation: </span>
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};
