import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  METRICS,
  getClawBySlug,
  getNorthClaw,
  getCompetitors,
  type Claw,
  type Metric,
} from "@/lib/compare-data";
import { AnimatedBar } from "./AnimatedBar";

/* ------------------------------------------------------------------ */
/*  Static generation                                                  */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return getCompetitors().map((c) => ({ variant: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ variant: string }>;
}): Promise<Metadata> {
  const { variant } = await params;
  const claw = getClawBySlug(variant);
  if (!claw) return {};
  return {
    title: `NorthClaw vs ${claw.name}: Security and Compliance Comparison | NorthClaw`,
    description: `Head-to-head comparison of NorthClaw and ${claw.name} across security, compliance, performance, auditability, sovereignty, and ecosystem metrics.`,
  };
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function VariantComparePage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  const competitor = getClawBySlug(variant);
  if (!competitor || competitor.ours) notFound();

  const northclaw = getNorthClaw();
  const others = getCompetitors().filter((c) => c.slug !== variant);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f] text-white">
      {/* ---- Nav ---- */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center gap-6 text-sm">
          <Link href="/" className="font-bold text-red-500 hover:text-red-400 transition-colors">
            NorthClaw
          </Link>
          <Link href="/compare" className="text-gray-400 hover:text-white transition-colors">
            All Comparisons
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-gray-300">vs {competitor.name}</span>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* ---- Hero ---- */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-red-500">NorthClaw</span>
            <span className="mx-3 text-gray-500">vs</span>
            <span style={{ color: competitor.color }}>{competitor.name}</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A head-to-head comparison across six key metrics for AI agent
            frameworks in regulated Canadian environments.
          </p>
        </header>

        {/* ---- Framework cards ---- */}
        <div className="mb-16 grid gap-6 md:grid-cols-2">
          <FrameworkCard claw={northclaw} />
          <FrameworkCard claw={competitor} />
        </div>

        {/* ---- Metric comparison ---- */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-semibold">Metric Comparison</h2>
          <div className="space-y-6">
            {METRICS.map((m) => (
              <MetricRow
                key={m.key}
                metric={m}
                left={northclaw}
                right={competitor}
              />
            ))}
          </div>
        </section>

        {/* ---- Security model detail ---- */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-semibold">Security Model Detail</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <SecurityCard claw={northclaw} />
            <SecurityCard claw={competitor} />
          </div>
        </section>

        {/* ---- Why NorthClaw ---- */}
        <section className="mb-16 rounded-xl border border-red-500/20 bg-red-500/5 p-8">
          <h2 className="mb-4 text-2xl font-semibold text-red-400">
            Why NorthClaw?
          </h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-red-500" />
              <span>
                <strong className="text-white">CASL and PIPEDA compliance built in</strong>{" "}
                &mdash; consent management and audit trails are part of the
                framework, not bolted on after deployment.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-red-500" />
              <span>
                <strong className="text-white">Data sovereignty by default</strong>{" "}
                &mdash; default-deny egress networking ensures data never leaves
                approved Canadian infrastructure without explicit permission.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-red-500" />
              <span>
                <strong className="text-white">Five-layer security model</strong>{" "}
                &mdash; container isolation, credential proxy, hash-chain audit
                logs, and a compliance gate that no other framework offers.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-red-500" />
              <span>
                <strong className="text-white">
                  Designed for Canadian enterprise
                </strong>{" "}
                &mdash; while {competitor.name} {competitor.security >= 8
                  ? "offers strong technical security, it lacks regulatory compliance awareness"
                  : "prioritizes other concerns, NorthClaw puts compliance and security first"}.
              </span>
            </li>
          </ul>
        </section>

        {/* ---- Other comparisons ---- */}
        <section>
          <h2 className="mb-6 text-2xl font-semibold">Other Comparisons</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm transition-colors hover:border-red-500/40 hover:bg-white/[0.04]"
              >
                NorthClaw vs{" "}
                <span className="font-medium" style={{ color: c.color }}>
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* ---- Footer ---- */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        <Link href="/" className="text-red-500 hover:text-red-400 transition-colors">
          NorthClaw
        </Link>{" "}
        &mdash; Compliance-first AI agent framework for Canadian enterprise.
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Server sub-components                                              */
/* ------------------------------------------------------------------ */

function FrameworkCard({ claw }: { claw: Claw }) {
  return (
    <div
      className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
      style={{ borderTopColor: claw.color, borderTopWidth: 3 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xl font-bold" style={{ color: claw.color }}>
          {claw.name}
        </h3>
        <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs text-gray-400">
          {claw.lang} &middot; {claw.lines}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-gray-400">{claw.description}</p>
    </div>
  );
}

function SecurityCard({ claw }: { claw: Claw }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
      <h3 className="mb-3 text-lg font-semibold" style={{ color: claw.color }}>
        {claw.name}
      </h3>
      <p className="text-sm leading-relaxed text-gray-400">
        {claw.securityModel}
      </p>
    </div>
  );
}

function MetricRow({
  metric,
  left,
  right,
}: {
  metric: Metric;
  left: Claw;
  right: Claw;
}) {
  const leftVal = left[metric.key] as number;
  const rightVal = right[metric.key] as number;
  const leftWins = leftVal > rightVal;
  const rightWins = rightVal > leftVal;
  const tie = leftVal === rightVal;

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
      <div className="mb-3 text-sm font-medium text-gray-300">
        {metric.label}
      </div>

      {/* NorthClaw row */}
      <div className="mb-2 flex items-center gap-3">
        <span className="w-24 shrink-0 text-right text-xs text-gray-400">
          {left.name}
        </span>
        <div className="relative h-6 flex-1 overflow-hidden rounded-full bg-white/5">
          <AnimatedBar
            value={leftVal}
            max={10}
            color={left.color}
            highlight={leftWins}
          />
        </div>
        <span
          className={`w-10 text-right text-sm font-mono ${
            leftWins ? "font-bold text-green-400" : tie ? "text-gray-300" : "text-gray-500"
          }`}
        >
          {leftVal}
        </span>
      </div>

      {/* Competitor row */}
      <div className="flex items-center gap-3">
        <span className="w-24 shrink-0 text-right text-xs text-gray-400">
          {right.name}
        </span>
        <div className="relative h-6 flex-1 overflow-hidden rounded-full bg-white/5">
          <AnimatedBar
            value={rightVal}
            max={10}
            color={right.color}
            highlight={rightWins}
          />
        </div>
        <span
          className={`w-10 text-right text-sm font-mono ${
            rightWins ? "font-bold text-red-400" : tie ? "text-gray-300" : "text-gray-500"
          }`}
        >
          {rightVal}
        </span>
      </div>
    </div>
  );
}
