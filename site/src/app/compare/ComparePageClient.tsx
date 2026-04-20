"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GitHubStars } from "@/components/GitHubStars";
import {
  CLAWS,
  METRICS,
  getCompetitors,
  getNorthClaw,
  type Claw,
  type Metric,
} from "@/lib/compare-data";

// --- Bar Component ---

function Bar({
  score,
  max = 10,
  color,
  highlight,
}: {
  score: number;
  max?: number;
  color: string;
  highlight: boolean;
}) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    setTimeout(() => setWidth((score / max) * 100), 100);
  }, [score, max]);
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${width}%`,
            backgroundColor: highlight ? color : "#4b5563",
            opacity: highlight ? 1 : 0.4,
            transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>
      <span
        className="text-[11px] font-mono w-6 text-right"
        style={{ color: highlight ? "#e5e7eb" : "#6b7280" }}
      >
        {score}
      </span>
    </div>
  );
}

// --- Compare Card ---

function CompareCard({
  claw,
  sortKey,
}: {
  claw: Claw;
  sortKey: string;
}) {
  const inner = (
    <div
      className={`p-4 rounded-lg border transition-all duration-300 ${
        claw.ours
          ? "border-red-500/40 bg-red-950/10"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-sm font-semibold text-white">{claw.name}</span>
          {claw.ours && (
            <span className="ml-2 text-[9px] font-medium bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded uppercase tracking-widest">
              Ours
            </span>
          )}
        </div>
        <span className="text-[10px] font-mono text-gray-600">
          {claw.lang} · {claw.lines}
        </span>
      </div>
      <div className="space-y-2">
        {METRICS.map((m) => (
          <div key={m.key}>
            <div className="text-[10px] text-gray-600 mb-0.5">{m.label}</div>
            <Bar
              score={claw[m.key] as number}
              color={claw.color}
              highlight={sortKey === m.key || claw.ours}
            />
          </div>
        ))}
      </div>
    </div>
  );

  if (claw.ours) {
    return inner;
  }

  return (
    <Link href={`/compare/${claw.slug}`} className="block">
      {inner}
    </Link>
  );
}

// --- Main Client Component ---

export default function ComparePageClient() {
  const [sortKey, setSortKey] = useState<string>("compliance");

  const sorted = [...CLAWS].sort(
    (a, b) =>
      (b[sortKey as keyof Claw] as number) -
      (a[sortKey as keyof Claw] as number)
  );

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 30%, #0a0a0f 100%)",
      }}
    >
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(239,68,68,0.04) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(239,68,68,0.02) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Nav */}
      <nav
        className="fixed top-0 w-full z-50 border-b border-white/[0.04]"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(10,10,15,0.85)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg">🍁</span>
              <span className="text-sm font-semibold tracking-tight">
                <span className="text-gray-400">north</span>
                <span className="text-red-500">claw</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-5 ml-4">
              <Link
                href="/"
                className="text-[13px] text-gray-500 hover:text-gray-300 transition-colors"
              >
                Home
              </Link>
              <span className="text-[13px] text-white">Compare</span>
              <Link
                href="/compliance"
                className="text-[13px] text-gray-500 hover:text-gray-300 transition-colors"
              >
                Compliance
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <GitHubStars />
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="relative pt-28 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-6">
            <span className="text-[11px] text-red-400 font-medium">
              ClearClaw — Honest Comparison
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-4">
            <span className="text-white">8 agent frameworks.</span>
            <br />
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Scored honestly.
            </span>
          </h1>
          <p className="text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
            Security, compliance, performance, auditability, sovereignty, and
            ecosystem. We score ourselves the same way we score everyone else.
            Click any competitor card for a head-to-head breakdown.
          </p>
        </div>
      </section>

      {/* Sort/Filter Buttons */}
      <section className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-[11px] text-gray-600 uppercase tracking-widest mr-2">
              Sort by
            </span>
            {METRICS.map((m) => (
              <button
                key={m.key}
                onClick={() => setSortKey(m.key)}
                className={`text-[12px] px-3 py-1.5 rounded-md border transition-all ${
                  sortKey === m.key
                    ? "border-red-500/40 bg-red-500/10 text-red-400"
                    : "border-white/[0.06] bg-white/[0.02] text-gray-500 hover:text-gray-300 hover:border-white/[0.12]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sorted.map((claw) => (
              <CompareCard key={claw.slug} claw={claw} sortKey={sortKey} />
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-6 rounded-xl border border-white/[0.06] bg-white/[0.02]">
            <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
              These scores are our assessment based on public documentation,
              source code review, and architecture analysis. We score ourselves
              by the same criteria. If you think we got something wrong,{" "}
              <a
                href="https://github.com/ai-for-canadians/northclaw/issues"
                target="_blank"
                rel="noopener"
                className="text-red-400 hover:text-red-300 transition-colors underline underline-offset-2"
              >
                open an issue
              </a>{" "}
              and we will update the scores.
            </p>
            <p className="text-[13px] text-gray-500 leading-relaxed">
              For details on how NorthClaw meets Canadian privacy requirements,
              see the{" "}
              <Link
                href="/compliance"
                className="text-red-400 hover:text-red-300 transition-colors underline underline-offset-2"
              >
                Compliance page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
