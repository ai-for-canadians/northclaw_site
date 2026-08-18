import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NorthClaw — How we map to Canadian privacy law",
  description:
    "How NorthClaw's clear-box controls map to Quebec Law 25 §17, the OPC's nine generative AI principles, PIPEDA, and the CLOUD Act sovereignty gap. Visibility, control, and evidence — not legal advice.",
};

// --- Data ---

const OPC_PRINCIPLES = [
  {
    num: "01",
    name: "Legal authority and consent",
    requirement:
      "Organizations must have legal authority or meaningful consent before using personal information with a generative AI tool.",
    control:
      "NorthClaw surfaces consent state per interaction in the clear receipt. When consent is pending or absent, the interaction is flagged before data leaves your org.",
    badge: "Flagged",
  },
  {
    num: "02",
    name: "Appropriate purposes",
    requirement:
      "Use of personal information with AI tools must be limited to the purpose for which it was collected.",
    control:
      "The clear receipt records the stated purpose at the point of input. Mismatched purposes are surfaced in the audit log.",
    badge: "Logged",
  },
  {
    num: "03",
    name: "Necessity and proportionality",
    requirement:
      "Only the minimum necessary personal information should be included in AI prompts.",
    control:
      "NorthClaw detects sensitive data categories in inputs and nudges staff to reduce scope before the prompt is sent.",
    badge: "Detected",
  },
  {
    num: "04",
    name: "Openness",
    requirement:
      "Organizations must be transparent about how they use AI and what happens to personal information.",
    control:
      "The clear receipt is a human-readable, signed record of every AI interaction — what went in, what model processed it, what jurisdiction it ran in. Openness by design.",
    badge: "Built-in",
  },
  {
    num: "05",
    name: "Accountability",
    requirement:
      "Organizations remain accountable for personal information processed through third-party AI tools.",
    control:
      "The tamper-evident audit log provides a complete chain of custody. Your privacy officer can produce interaction records for any OPC inquiry.",
    badge: "Built-in",
  },
  {
    num: "06",
    name: "Individual access",
    requirement:
      "Individuals have a right to know whether their personal information has been used with AI tools.",
    control:
      "The clear receipt log is exportable and maps to individual interactions, supporting subject-access requests.",
    badge: "Logged",
  },
  {
    num: "07",
    name: "Limiting collection",
    requirement:
      "Personal information should not be collected or retained by AI vendors beyond what is necessary.",
    control:
      "NorthClaw flags inputs where vendor data-handling terms — no-train clauses, retention limits, sub-processor lists — are absent or unverified.",
    badge: "Flagged",
  },
  {
    num: "08",
    name: "Accuracy",
    requirement:
      "Personal information used with AI tools should be accurate and up to date.",
    control:
      "Out of direct scope for NorthClaw — accuracy is the organization's responsibility. The clear receipt records the data state at the time of input.",
    badge: "Logged",
  },
  {
    num: "09",
    name: "Safeguards",
    requirement:
      "Appropriate technical and organizational safeguards must be in place before personal information is shared with an AI system.",
    control:
      "NorthClaw is the safeguard layer: catch, flag, redact, and receipt before data reaches the model. Detection runs on-device via Private AI/Presidio — data does not transit an additional cloud.",
    badge: "Built-in",
  },
];

const LAW25_FACTORS = [
  {
    factor: "§17 Factor 1 — Sensitivity",
    requirement:
      "The PIA must assess the sensitivity of the personal information being transferred outside Quebec.",
    control:
      "NorthClaw classifies input data by sensitivity category (partner data, client PII, health-adjacent, financial). The clear receipt records the classification at the moment of input.",
    badge: "Detected",
  },
  {
    factor: "§17 Factor 2 — Purpose",
    requirement:
      "The transfer must be necessary for a legitimate purpose.",
    control:
      "Purpose is recorded in the clear receipt. Transfers flagged as lacking a documented purpose are surfaced to your privacy officer.",
    badge: "Logged",
  },
  {
    factor: "§17 Factor 3 — Protection measures (contractual)",
    requirement:
      "The organization must have a written agreement with the recipient that ensures adequate protection — including no-train clauses, data-retention limits, sub-processor lists, breach notification, and audit rights.",
    control:
      "NorthClaw's AI Assessment maps every AI tool your org uses against its vendor agreement. The most common gap: consumer and free-tier tools lack DPAs entirely. This is the §17 Factor 3 deficiency that creates real legal exposure.",
    badge: "Audited",
  },
  {
    factor: "§17 Factor 4 — Destination-state legal framework",
    requirement:
      "The organization must assess whether the destination state offers protection equivalent to Quebec's. If not, the transfer requires additional mitigation.",
    control:
      "The clear receipt displays the jurisdiction of every model used (e.g., 'Anthropic — US CLOUD Act jurisdiction'). Neither ChatGPT nor Claude offers true Canadian sovereignty: both are US companies subject to CLOUD Act compulsion regardless of where data is stored. NorthClaw surfaces this at the point of transfer, not after the fact.",
    badge: "Built-in",
  },
];

const CLOUD_ACT_POINTS = [
  {
    title: "Residency is not sovereignty",
    detail:
      "A US company storing data on Canadian servers is still subject to CLOUD Act compulsion through US legal process. Storing data in Canada with a US vendor does not eliminate cross-border risk under Quebec Law 25 §17.",
  },
  {
    title: "What NorthClaw does",
    detail:
      "NorthClaw labels every AI interaction with the model's jurisdiction and CLOUD Act exposure status. This is the information your privacy officer needs for the §17 Factor 4 assessment — without having to research it themselves for every tool your team uses.",
  },
  {
    title: "Sovereignty-critical routing",
    detail:
      "For workloads where CLOUD Act exposure is unacceptable, NorthClaw can route to Canadian-hosted or training-data-transparent models (such as AI2's OLMo series) and display their published data provenance. The clear receipt records which model processed the interaction and why.",
  },
];

const HONEST_CLAIMS = [
  {
    can: true,
    claim: "Gives your org visibility into what personal information staff send to AI tools",
  },
  {
    can: true,
    claim:
      "Catches cross-border personal information transfers before they happen and flags them against Quebec Law 25 §17",
  },
  {
    can: true,
    claim:
      "Produces signed, tamper-evident audit evidence for a Law 25 PIA or OPC inquiry",
  },
  {
    can: true,
    claim:
      "Operationalizes the OPC's accountability, openness, limiting-collection, and safeguards principles in your day-to-day AI use",
  },
  {
    can: true,
    claim:
      "Identifies missing contractual protections (DPA, no-train, sub-processor lists) in your vendor agreements — the Factor 3 gap",
  },
  {
    can: false,
    claim:
      "Makes you compliant with Law 25 or PIPEDA. Compliance is your organization's non-delegable duty. NorthClaw provides visibility, control, and evidence — not liability transfer.",
  },
  {
    can: false,
    claim:
      "Eliminates legal risk. NorthClaw reduces exposure; it does not transfer liability to us.",
  },
  {
    can: false,
    claim:
      "Guarantees Canadian data residency. We can route to Canadian-hosted models, but residency alone does not equal sovereignty under the CLOUD Act.",
  },
];

// --- Components ---

function BadgeColor({ badge }: { badge: string }) {
  const styles: Record<string, string> = {
    "Built-in": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    Detected: "bg-red-500/15 text-red-400 border-red-500/20",
    Flagged: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    Logged: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    Audited: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  };
  return (
    <span
      className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded border uppercase tracking-widest ${styles[badge] ?? "bg-gray-500/15 text-gray-400 border-gray-500/20"}`}
    >
      {badge}
    </span>
  );
}

function ControlRow({
  num,
  name,
  requirement,
  control,
  badge,
}: {
  num?: string;
  name: string;
  requirement: string;
  control: string;
  badge: string;
}) {
  return (
    <div className="group relative p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-300">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <div className="flex items-start gap-3 md:w-[38%] flex-shrink-0">
          {num && (
            <span className="text-[11px] font-mono text-red-500/60 mt-0.5 flex-shrink-0">
              {num}
            </span>
          )}
          <div>
            <h3 className="text-sm font-semibold text-white">{name}</h3>
            <p className="text-[12px] text-gray-600 mt-0.5 leading-relaxed">{requirement}</p>
          </div>
        </div>
        <div className="flex-1 flex items-start justify-between gap-3">
          <p className="text-[13px] text-gray-400 leading-relaxed">{control}</p>
          <div className="flex-shrink-0 mt-0.5">
            <BadgeColor badge={badge} />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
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
          style={{
            background: "radial-gradient(ellipse, rgba(239,68,68,0.04) 0%, transparent 70%)",
          }}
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
              <span className="text-[13px] text-white">Regulatory mapping</span>
            </div>
          </div>
          <a
            href="mailto:hello@northclaw.org"
            className="text-[12px] font-medium bg-red-600 hover:bg-red-500 text-white px-4 py-1.5 rounded-md transition-colors"
          >
            Get the audit
          </a>
        </div>
      </nav>

      {/* Header */}
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-6">
            <span className="text-[11px] text-red-400 font-medium">
              Quebec Law 25 · OPC 9 principles · PIPEDA · CLOUD Act
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-white">How NorthClaw maps to</span>{" "}
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Canadian privacy law
            </span>
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
            AIDA is dead. The rules that bind Canadian organizations today are privacy rules. This page
            shows how NorthClaw&apos;s clear-box controls map to the regulations that apply when your
            staff sends data to an AI model.
          </p>
          <p className="text-[12px] text-gray-700 max-w-xl mx-auto mt-4">
            Visibility, control, and evidence only. Nothing on this page is legal advice, and NorthClaw
            does not make your organization compliant — that is your non-delegable duty.
          </p>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            {[
              { badge: "Built-in", label: "Architecture-level" },
              { badge: "Detected", label: "Detects at input" },
              { badge: "Flagged", label: "Flags for review" },
              { badge: "Logged", label: "Logged in receipt" },
              { badge: "Audited", label: "Assessed in AI audit" },
            ].map(({ badge, label }) => (
              <div key={badge} className="flex items-center gap-2">
                <BadgeColor badge={badge} />
                <span className="text-[11px] text-gray-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPC 9 Principles */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              OPC 9 Generative AI Principles
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
              Canada&apos;s Privacy Commissioner and provincial counterparts published nine principles
              for generative AI use in 2023. These are not hard law, but they represent the OPC&apos;s
              current enforcement posture and the standard a compliant organization would meet.
              NorthClaw operationalizes the four most actionable ones at the tool level.
            </p>
          </div>
          <div className="space-y-3">
            {OPC_PRINCIPLES.map((p) => (
              <ControlRow key={p.num} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Quebec Law 25 §17 */}
      <section className="px-6 pb-20 border-t border-white/[0.04] pt-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-[10px] font-mono text-red-500/60 uppercase tracking-widest">
                The sharpest wedge
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              Quebec Law 25 §17 — The four factors
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
              Law 25 §17 makes a Privacy Impact Assessment legally mandatory BEFORE any personal
              information is communicated outside Quebec. A US-hosted LLM qualifies as a cross-border
              transfer. The PIA must weigh four factors. Fines: up to C$25M or 4% of worldwide
              turnover — the only Canadian privacy regime with GDPR-scale penalties in force.
            </p>
            <p className="text-[12px] text-gray-600 mt-3">
              Note: §17 does not name LLMs by name. The mapping below is well-reasoned analysis, not
              black-letter text. Present this to your legal counsel.
            </p>
          </div>
          <div className="space-y-3">
            {LAW25_FACTORS.map((f) => (
              <ControlRow
                key={f.factor}
                name={f.factor}
                requirement={f.requirement}
                control={f.control}
                badge={f.badge}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CLOUD Act */}
      <section className="px-6 pb-20 border-t border-white/[0.04] pt-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              The CLOUD Act sovereignty gap
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
              The US CLOUD Act allows US authorities to compel US companies to produce data held
              anywhere in the world, subject to US legal process. This means that neither ChatGPT nor
              Claude offers true Canadian data sovereignty, regardless of where the data is stored.
              Under Quebec Law 25 §17 Factor 4, this is a material consideration for any org
              conducting a PIA before a cross-border transfer.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CLOUD_ACT_POINTS.map((p) => (
              <div
                key={p.title}
                className="p-5 rounded-xl border border-white/[0.06] bg-white/[0.02]"
              >
                <h3 className="text-sm font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest claims */}
      <section className="px-6 pb-20 border-t border-white/[0.04] pt-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">
              What we will and won&apos;t say
            </span>
            <h2 className="text-2xl font-bold mt-3 tracking-tight">
              Honest claims only
            </h2>
            <p className="text-sm text-gray-500 mt-3 max-w-lg mx-auto">
              The rules around AI and privacy are still being written. We won&apos;t overstate what
              NorthClaw does — and we won&apos;t understate the exposure your org carries when staff
              paste client data into a US AI tool without contractual protections.
            </p>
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
                <p className="text-[13px] text-gray-400 leading-relaxed">{c.claim}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 border-t border-white/[0.04] pt-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-10">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-3">
              Start with a free AI Assessment
            </h2>
            <p className="text-sm text-gray-500 mb-8 max-w-lg mx-auto">
              A 30–60 minute pro-bono session for mission-driven Canadian orgs. We map where your
              org sends data to AI, surface the §17 Factor 3 gaps in your vendor agreements, and
              give you a game plan — including where AI can increase revenue and reduce workload.
              Privacy exposure is one input, not the headline.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/"
                className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:bg-white/[0.03]"
              >
                Back to home
              </Link>
              <a
                href="mailto:hello@northclaw.org"
                className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
              >
                Request a free AI Assessment
              </a>
            </div>
          </div>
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
            <span className="text-[11px] text-gray-600 ml-2">by AI for Canadians</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors">
              Home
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
