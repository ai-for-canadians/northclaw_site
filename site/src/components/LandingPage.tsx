"use client";

import { useState } from "react";
import Link from "next/link";

// --- Data ---

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Why Canada", href: "#why-canada" },
  { label: "The audit", href: "#audit" },
  { label: "About", href: "#about" },
];

const PILLARS = [
  {
    num: "01",
    title: "Catch before it reaches the model",
    desc: "Staff paste partner data, client names, and personal information into AI tools every day. NorthClaw intercepts those inputs and surfaces what it found — before it leaves your org.",
  },
  {
    num: "02",
    title: "Flag cross-border transfers",
    desc: "Sending personal information to a US-hosted model is a cross-border transfer under Quebec Law 25. That triggers a Privacy Impact Assessment requirement. NorthClaw makes those transfers visible so your team can act.",
  },
  {
    num: "03",
    title: "Emit a clear receipt",
    desc: "Every AI interaction produces a signed, human-readable record: what data went in, what was flagged or redacted, which model processed it, and what jurisdiction it ran in. This is the audit evidence your privacy officer needs.",
  },
  {
    num: "04",
    title: "Remediate without outing anyone",
    desc: "When sensitive data is found, the system flags the category, not the person. Individuals get a nudge to adjust; managers get aggregate visibility. No blame, no surveillance — just correction.",
  },
];

const REGULATION_POINTS = [
  {
    label: "Quebec Law 25 §17",
    detail:
      "Requires a Privacy Impact Assessment before personal information is communicated outside Quebec. A US-hosted LLM qualifies. Fines up to $25M or 4% of worldwide turnover.",
    badge: "Legal reason to buy now",
    badgeColor: "text-red-400 bg-red-500/10 border-red-500/20",
  },
  {
    label: "OPC 9 Generative AI Principles",
    detail:
      "Canada's Privacy Commissioner and provincial counterparts published nine principles for generative AI in 2023. NorthClaw operationalizes the accountability, openness, limiting-collection, and safeguards principles.",
    badge: "Federal + provincial",
    badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    label: "The unadjudicated gap",
    detail:
      "Canada's regulators found OpenAI's training practices non-compliant (PIPEDA #2026-002) but explicitly declined to assess what happens when your org pastes client data into ChatGPT. That risk is yours to manage.",
    badge: "Self-managed risk",
    badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    label: "CLOUD Act exposure",
    detail:
      "Neither ChatGPT nor Claude offers true Canadian sovereignty. Both are US companies subject to the CLOUD Act regardless of where the data is stored. Residency is not sovereignty.",
    badge: "Sovereignty gap",
    badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
];

const AUDIT_STEPS = [
  "Inventory every surface where staff or vendors send data to AI tools",
  "Surface shadow AI: the tools people use but haven't disclosed",
  "Map cross-border personal information transfers and their destinations",
  "Capture consent state and vendor data-handling terms",
  "Identify missing contractual guarantees — DPA, no-train clauses, sub-processor lists, breach notice",
  "Deliver a findings pack scored against Quebec Law 25 §17's four factors and the OPC 9 principles",
];

const HONEST_CLAIMS = [
  {
    can: true,
    claim:
      "Gives your org visibility into what staff send to AI tools",
  },
  {
    can: true,
    claim:
      "Flags personal information inputs before they cross a border",
  },
  {
    can: true,
    claim:
      "Produces audit evidence for a Law 25 PIA or OPC inquiry",
  },
  {
    can: true,
    claim:
      "Helps you operationalize the OPC's accountability and safeguards principles",
  },
  {
    can: false,
    claim:
      "Makes you compliant. Compliance is your org's non-delegable duty — we give you visibility, control, and evidence.",
  },
  {
    can: false,
    claim:
      "Eliminates legal risk. NorthClaw reduces exposure; it doesn't transfer liability.",
  },
];

// --- Components ---

function PillarCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative p-6 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-500">
      <span className="text-[11px] font-mono text-red-500/60 block mb-3">
        {num}
      </span>
      <h3 className="text-sm font-semibold text-white mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-[13px] leading-relaxed text-gray-500">{desc}</p>
    </div>
  );
}

function RegCard({
  label,
  detail,
  badge,
  badgeColor,
}: {
  label: string;
  detail: string;
  badge: string;
  badgeColor: string;
}) {
  return (
    <div className="p-6 rounded-xl border border-white/[0.06] bg-white/[0.02]">
      <div className="flex items-start justify-between gap-4 mb-3">
        <span className="text-sm font-semibold text-white">{label}</span>
        <span
          className={`flex-shrink-0 text-[9px] font-mono uppercase tracking-widest px-2 py-1 rounded border ${badgeColor}`}
        >
          {badge}
        </span>
      </div>
      <p className="text-[13px] text-gray-500 leading-relaxed">{detail}</p>
    </div>
  );
}

export default function LandingPage() {
  const [activeSection, setActiveSection] = useState("");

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
          <a href="#" className="flex items-center gap-2">
            <span className="text-lg">🍁</span>
            <span className="text-sm font-semibold tracking-tight">
              <span className="text-gray-400">north</span>
              <span className="text-red-500">claw</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[13px] transition-colors ${
                  activeSection === l.href.replace("#", "")
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#audit"
            className="text-[12px] font-medium bg-red-600 hover:bg-red-500 text-white px-4 py-1.5 rounded-md transition-colors"
          >
            Get the audit
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-6">
            <span className="text-[11px] text-red-400 font-medium">
              🇨🇦 Canadian sovereignty-first
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-white">Your org uses AI.</span>
            <br />
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Nobody can see what goes in.
            </span>
          </h1>

          <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-6 leading-relaxed">
            NorthClaw is the clear box: it catches sensitive and partner data
            before it reaches an AI model, flags cross-border transfers, and
            produces a signed receipt for every interaction. Visibility,
            control, and audit evidence — without blaming anyone.
          </p>

          <p className="text-sm text-gray-600 max-w-md mx-auto mb-10 leading-relaxed">
            Built for Canadian nonprofits, mission-driven organizations, and
            any org that holds partner or client data. Grounded in Quebec Law
            25, PIPEDA, and the OPC&apos;s nine generative AI principles.
          </p>

          <div className="flex items-center justify-center gap-3">
            <a
              href="#audit"
              className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
            >
              Start with a free AI Assessment
            </a>
            <a
              href="#how-it-works"
              className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:bg-white/[0.03]"
            >
              How it works
            </a>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="border-y border-white/[0.04] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                stat: "47–49%",
                label:
                  "of workers use unsanctioned AI tools at work",
              },
              {
                stat: "~33%",
                label: "share enterprise or client data with those tools",
              },
              {
                stat: "$25M",
                label:
                  "max fine under Quebec Law 25 for improper cross-border data transfer",
              },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-2xl md:text-3xl font-bold text-red-400 font-mono mb-2">
                  {s.stat}
                </div>
                <div className="text-sm text-gray-500 leading-relaxed">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
              How it works
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">
              A clear box instead of a black box
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
              The value is not the model. It&apos;s the harness around it. NorthClaw
              is a Canadian harness that lets your org use frontier AI safely
              and legally.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PILLARS.map((p) => (
              <PillarCard key={p.num} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* The clear receipt */}
      <section className="py-16 px-6 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
                The clear receipt
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              A signed, human-readable record for every AI interaction
            </h3>
            <div className="font-mono text-[12px] text-gray-500 leading-relaxed space-y-1 bg-black/30 rounded-lg p-5 border border-white/[0.04]">
              <div>
                <span className="text-red-400">interaction_id:</span> nc_20260710_a3f9
              </div>
              <div>
                <span className="text-red-400">timestamp:</span> 2026-07-10T14:32:11Z
              </div>
              <div>
                <span className="text-red-400">model:</span> Claude Sonnet · Anthropic (US CLOUD Act jurisdiction)
              </div>
              <div>
                <span className="text-red-400">data_in:</span> [REDACTED — partner name detected, 1 instance]
              </div>
              <div>
                <span className="text-red-400">cross_border_transfer:</span> YES — personal info routing to US
              </div>
              <div>
                <span className="text-red-400">pia_required:</span> YES (Quebec Law 25 §17)
              </div>
              <div>
                <span className="text-red-400">consent_state:</span> pending review
              </div>
              <div>
                <span className="text-red-400">remediation:</span> flagged to privacy officer · user notified (no blame)
              </div>
              <div>
                <span className="text-red-400">hash:</span> sha256:e3b0c44...
              </div>
            </div>
            <p className="text-[12px] text-gray-600 mt-4 leading-relaxed">
              Built on C2PA claim patterns. Every receipt references the prior
              entry. Tampering breaks the chain. Stored outside AI-reach.
            </p>
          </div>
        </div>
      </section>

      {/* Why Canada */}
      <section id="why-canada" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
              Why Canada
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">
              Canada governs AI through privacy law
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
              AIDA is dead. The rules that bind you today are privacy rules.
              Here is what that means for your org.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REGULATION_POINTS.map((r) => (
              <RegCard key={r.label} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* Honest claims */}
      <section className="py-16 px-6 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
              What we will and won&apos;t say
            </span>
            <h2 className="text-2xl font-bold mt-3 tracking-tight">
              Honest claims only
            </h2>
          </div>
          <div className="space-y-3">
            {HONEST_CLAIMS.map((c, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-lg border border-white/[0.06] bg-white/[0.02]"
              >
                <span
                  className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold mt-0.5 ${
                    c.can
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {c.can ? "✓" : "✗"}
                </span>
                <p className="text-[13px] text-gray-400 leading-relaxed">
                  {c.claim}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The AI Assessment */}
      <section id="audit" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
            Start here
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight mb-4">
            Free AI Assessment for mission-driven orgs
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            A 30–60 minute pro-bono session. We map where your org already
            sends data to AI, surface any cross-border transfers, identify gaps
            in your vendor agreements, and give you a game plan — including
            where AI can increase revenue and reduce workload. Privacy exposure
            is one input, not the headline.
          </p>

          <div className="max-w-2xl mx-auto mb-10">
            <h3 className="text-sm font-semibold text-white mb-5 text-left">
              What we cover
            </h3>
            <div className="space-y-2 text-left">
              {AUDIT_STEPS.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-[11px] font-mono text-red-500/60 mt-0.5 flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[13px] text-gray-400 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <a
            href="mailto:hello@northclaw.org"
            className="inline-block bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-8 py-3 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
          >
            Request a free AI Assessment
          </a>
          <p className="text-[11px] text-gray-600 mt-4">
            We work with nonprofits, foundations, and mission-driven orgs
            first. No pitch at the end.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
            Built by
          </span>
          <h2 className="text-xl font-bold mt-3 tracking-tight mb-4">
            AI for Canadians
          </h2>
          <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
            Patrick Farrar is an AI Expert in Residence at Toronto Metropolitan
            University and the founder of AI for Canadians. He works with
            nonprofits, incubators, and Canadian organizations getting serious
            about AI governance. NorthClaw is the tool he wished existed.
          </p>
          <Link
            href="https://aiforcanadians.org"
            className="text-[13px] text-red-400 hover:text-red-300 transition-colors underline underline-offset-4"
          >
            Learn more at aiforcanadians.org
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-base">🍁</span>
            <span className="text-sm font-semibold tracking-tight">
              <span className="text-gray-400">north</span>
              <span className="text-red-500">claw</span>
            </span>
            <span className="text-[11px] text-gray-600 ml-2">
              by AI for Canadians
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/compliance"
              className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors"
            >
              Compliance
            </Link>
            <a
              href="mailto:hello@northclaw.org"
              className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors"
            >
              Contact
            </a>
          </div>
          <p className="text-[11px] text-gray-700">
            Visibility, control, and evidence. Not legal advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
