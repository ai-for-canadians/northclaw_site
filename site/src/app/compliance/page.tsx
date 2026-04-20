import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NorthClaw Compliance — PIPEDA, CASL & Law 25 Control Mapping",
  description:
    "Mapping NorthClaw's technical controls to Canadian privacy regulations — PIPEDA's 10 Fair Information Principles, CASL electronic messaging rules, and Quebec's Law 25.",
};

const PIPEDA_PRINCIPLES = [
  {
    num: "01",
    name: "Accountability",
    description: "Organization responsible for personal information under its control",
    control: "Tamper-evident audit log with SHA-256 hash chain, designated data controller logging",
    badge: "Enforced",
  },
  {
    num: "02",
    name: "Identifying Purposes",
    description: "Purposes identified at or before time of collection",
    control: "CASL consent gate classifies commercial vs transactional, purpose recorded per message",
    badge: "Built-in",
  },
  {
    num: "03",
    name: "Consent",
    description: "Knowledge and consent required for collection, use, or disclosure",
    control: "Real-time consent verification before every outbound message, consent database on host",
    badge: "Enforced",
  },
  {
    num: "04",
    name: "Limiting Collection",
    description: "Collection limited to what is necessary for identified purposes",
    control: "Default-deny egress, agents can only access explicitly allowed data",
    badge: "Enforced",
  },
  {
    num: "05",
    name: "Limiting Use, Disclosure, Retention",
    description: "Personal info used only for identified purposes, retained only as needed",
    control: "Container isolation (agents can't see other agents' data), 120s hard timeout destroys containers",
    badge: "Enforced",
  },
  {
    num: "06",
    name: "Accuracy",
    description: "Personal information kept accurate, complete, and up-to-date",
    control: "Consent database maintained on host with versioned records",
    badge: "Host-level",
  },
  {
    num: "07",
    name: "Safeguards",
    description: "Protected by security safeguards appropriate to sensitivity",
    control: "5-layer security model (container, network, credentials, audit, compliance)",
    badge: "Enforced",
  },
  {
    num: "08",
    name: "Openness",
    description: "Policies and practices readily available to individuals",
    control: "Open source (MIT), all security controls inspectable",
    badge: "Built-in",
  },
  {
    num: "09",
    name: "Individual Access",
    description: "Right to access and challenge accuracy of personal information",
    control: "/consent-export skill exports all consent records (JSON, CSV, text)",
    badge: "Built-in",
  },
  {
    num: "10",
    name: "Challenging Compliance",
    description: "Ability to challenge an organization's compliance with these principles",
    control: "Tamper-evident audit log provides complete evidence chain for regulators",
    badge: "Enforced",
  },
];

const CASL_REQUIREMENTS = [
  {
    name: "Express Consent",
    description: "Explicit permission required before sending commercial electronic messages",
    control: "Consent gate requires express consent for commercial messages, records consent type and timestamp",
    badge: "Enforced",
  },
  {
    name: "Implied Consent",
    description: "Permitted in limited circumstances with existing business relationship",
    control: "Jurisdiction detection with automatic implied consent rules, time-limited tracking",
    badge: "Built-in",
  },
  {
    name: "Commercial Electronic Messages",
    description: "CEMs must include sender identification, contact info, and unsubscribe mechanism",
    control: "Automatic CASL field injection (sender ID, unsubscribe mechanism, physical address)",
    badge: "Enforced",
  },
  {
    name: "Unsubscribe Mechanism",
    description: "Functional unsubscribe in every CEM, processed within 10 business days",
    control: "Built into CASL consent gate, processed within 10 business days",
    badge: "Built-in",
  },
];

const LAW25_REQUIREMENTS = [
  {
    name: "Privacy Impact Assessment",
    description: "PIA required for projects involving personal information",
    control: "Audit log provides complete record for PIA",
    badge: "Built-in",
  },
  {
    name: "Consent for Communication",
    description: "Consent required under Quebec-specific rules",
    control: "Consent gate supports Quebec-specific consent requirements",
    badge: "Enforced",
  },
  {
    name: "Data Residency",
    description: "Personal information must be handled with jurisdictional awareness",
    control: "Canadian infrastructure, data stays on Canadian servers",
    badge: "Host-level",
  },
  {
    name: "Incident Notification",
    description: "Breach notification obligations under Law 25",
    control: "Tamper-evident audit enables rapid incident response and notification",
    badge: "Built-in",
  },
  {
    name: "Right to Data Portability",
    description: "Individuals can request their data in a transferable format",
    control: "/consent-export provides data in standard formats",
    badge: "Built-in",
  },
];

function BadgeColor({ badge }: { badge: string }) {
  const styles: Record<string, string> = {
    Enforced: "bg-red-500/15 text-red-400 border-red-500/20",
    "Built-in": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    "Host-level": "bg-amber-500/15 text-amber-400 border-amber-500/20",
  };
  return (
    <span
      className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded border uppercase tracking-widest ${styles[badge] ?? "bg-gray-500/15 text-gray-400 border-gray-500/20"}`}
    >
      {badge}
    </span>
  );
}

export default function CompliancePage() {
  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 30%, #0a0a0f 100%)",
      }}
    >
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.04) 0%, transparent 70%)" }}
        />
      </div>

      {/* Nav */}
      <nav
        className="fixed top-0 w-full z-50 border-b border-white/[0.04]"
        style={{ backdropFilter: "blur(20px)", background: "rgba(10,10,15,0.85)" }}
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
              <Link href="/" className="text-[13px] text-gray-500 hover:text-gray-300 transition-colors">
                Home
              </Link>
              <Link href="/compare" className="text-[13px] text-gray-500 hover:text-gray-300 transition-colors">
                Compare
              </Link>
              <span className="text-[13px] text-white">Compliance</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ai-for-canadians/northclaw"
              target="_blank"
              rel="noopener"
              className="text-[12px] font-medium border border-white/[0.1] hover:border-white/[0.2] text-gray-300 px-4 py-1.5 rounded-md transition-colors hover:bg-white/[0.03]"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-6">
            <span className="text-[11px] text-red-400 font-medium">
              PIPEDA + CASL + Law 25
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-white">Compliance control</span>{" "}
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              mapping
            </span>
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Every NorthClaw technical control mapped to the Canadian privacy regulation it satisfies.
            Forward this page to your legal team.
          </p>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex items-center gap-2">
              <BadgeColor badge="Enforced" />
              <span className="text-[11px] text-gray-600">Runtime-enforced</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeColor badge="Built-in" />
              <span className="text-[11px] text-gray-600">Architecture-level</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeColor badge="Host-level" />
              <span className="text-[11px] text-gray-600">Host configuration</span>
            </div>
          </div>
        </div>
      </section>

      {/* PIPEDA Section */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              PIPEDA — 10 Fair Information Principles
            </h2>
            <p className="text-sm text-gray-500">
              Canada&apos;s federal private-sector privacy law. Each principle maps to a concrete
              NorthClaw control.
            </p>
          </div>
          <div className="space-y-3">
            {PIPEDA_PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="group relative p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex items-start gap-3 md:w-1/3 flex-shrink-0">
                    <span className="text-[11px] font-mono text-red-500/60 mt-0.5">{p.num}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                      <p className="text-[12px] text-gray-600 mt-0.5 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 flex items-start justify-between gap-3">
                    <p className="text-[13px] text-gray-400 leading-relaxed">{p.control}</p>
                    <div className="flex-shrink-0 mt-0.5">
                      <BadgeColor badge={p.badge} />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASL Section */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              CASL — Canada&apos;s Anti-Spam Legislation
            </h2>
            <p className="text-sm text-gray-500">
              Requirements for sending commercial electronic messages. NorthClaw&apos;s consent gate
              handles these at runtime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CASL_REQUIREMENTS.map((r) => (
              <div
                key={r.name}
                className="group relative p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-sm font-semibold text-white">{r.name}</h3>
                  <BadgeColor badge={r.badge} />
                </div>
                <p className="text-[12px] text-gray-600 mb-3">{r.description}</p>
                <p className="text-[13px] text-gray-400 leading-relaxed">{r.control}</p>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Law 25 Section */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              Law 25 — Quebec Privacy Modernization
            </h2>
            <p className="text-sm text-gray-500">
              Quebec&apos;s privacy law with stricter consent and data residency requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {LAW25_REQUIREMENTS.map((r) => (
              <div
                key={r.name}
                className="group relative p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-sm font-semibold text-white">{r.name}</h3>
                  <BadgeColor badge={r.badge} />
                </div>
                <p className="text-[12px] text-gray-600 mb-3">{r.description}</p>
                <p className="text-[13px] text-gray-400 leading-relaxed">{r.control}</p>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-10">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-3">
              Forward this page to your legal team
            </h2>
            <p className="text-sm text-gray-500 mb-8 max-w-lg mx-auto">
              Every control listed above is implemented in code, not policy documents.
              Your legal team can verify each one in the open-source repository.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/ai-for-canadians/northclaw"
                target="_blank"
                rel="noopener"
                className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:bg-white/[0.03]"
              >
                View on GitHub
              </a>
              <Link
                href="/#get-started"
                className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-[12px] text-gray-600">
            NorthClaw — Compliance-first AI agents for Canadian enterprise
          </span>
          <span className="text-[12px] text-gray-600">MIT License</span>
        </div>
      </footer>
    </div>
  );
}
