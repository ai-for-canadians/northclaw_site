"use client";

import { useState, useEffect, useRef } from "react";
import { GitHubStars } from "@/components/GitHubStars";
import Link from "next/link";

// --- Data ---
const FEATURES = [
  { num: "01", title: "CASL Consent Gate", desc: "Every outbound message passes through real-time consent verification. Commercial vs transactional classification, jurisdiction detection, automatic CASL field injection. Runs on the host, outside agent containers. A compromised agent cannot bypass it.", icon: "🛡️" },
  { num: "02", title: "Default-Deny Egress", desc: "Agents cannot reach the internet. Period. Docker --internal network blocks all outbound traffic. The credential proxy is the only path out. Even under prompt injection, your data stays put.", icon: "🔒" },
  { num: "03", title: "Container Isolation", desc: "Every agent runs in its own sealed container. Read-only root filesystem, seccomp syscall filtering, no-new-privileges flag. One agent cannot see another agent's data. OS-level walls, not app-level promises.", icon: "📦" },
  { num: "04", title: "Tamper-Evident Audit", desc: "Every agent action logged with SHA-256 hash chain. Each entry references the previous. Tampering breaks the chain. Stored outside container reach. When regulators ask what your AI did, you can prove it.", icon: "📋" },
  { num: "05", title: "Canadian Data Residency", desc: "Persistent data stays on Canadian infrastructure. Consent database, audit logs, agent memory, all local. Inference routing through nearest endpoints with full sovereignty roadmap via TELUS AI Factory.", icon: "🍁" },
  { num: "06", title: "Skills, Not Features", desc: "New capabilities via SKILL.md files. No PRs to main branch. The core stays lean. Pipeline briefings, meeting debriefs, proposal drafting, compliance exports. Add what you need, nothing you don't.", icon: "⚡" },
];

const METRICS = [
  { key: "security", label: "Security" },
  { key: "compliance", label: "Compliance" },
  { key: "performance", label: "Performance" },
  { key: "audit", label: "Auditability" },
  { key: "sovereignty", label: "Sovereignty" },
  { key: "ecosystem", label: "Ecosystem" },
];

const CLAWS = [
  { name: "NorthClaw", lang: "TS", lines: "<5K", security: 9.5, compliance: 10, performance: 8, ecosystem: 6, audit: 10, sovereignty: 9, ours: true, color: "#ef4444" },
  { name: "NanoClaw", lang: "TS", lines: "~3.9K", security: 7, compliance: 1, performance: 8, ecosystem: 5, audit: 10, sovereignty: 3, ours: false, color: "#8b5cf6" },
  { name: "OpenClaw", lang: "TS", lines: "~430K", security: 3, compliance: 1, performance: 4, ecosystem: 10, audit: 1, sovereignty: 2, ours: false, color: "#f59e0b" },
  { name: "ZeroClaw", lang: "Rust", lines: "~15K", security: 8.5, compliance: 1, performance: 10, ecosystem: 6, audit: 7, sovereignty: 4, ours: false, color: "#10b981" },
  { name: "IronClaw", lang: "Rust", lines: "~12K", security: 10, compliance: 1, performance: 7, ecosystem: 3, audit: 8, sovereignty: 6, ours: false, color: "#6366f1" },
  { name: "NemoClaw", lang: "Python", lines: "~20K", security: 7, compliance: 2, performance: 5, ecosystem: 7, audit: 5, sovereignty: 7, ours: false, color: "#84cc16" },
];

const SKILL_CATEGORIES = [
  {
    name: "Compliance",
    icon: "🛡️",
    skills: [
      { cmd: "/pia", desc: "Privacy impact assessment. Automated PIPEDA/Law 25 analysis." },
      { cmd: "/dsar", desc: "Data subject access request. Export all stored personal data." },
      { cmd: "/reg-monitor", desc: "Regulatory monitoring. Track changes to Canadian privacy law." },
      { cmd: "/breach", desc: "Breach response workflow. Notification timelines and templates." },
      { cmd: "/pii-scan", desc: "Scan agent memory and logs for unprotected personal data." },
      { cmd: "/consent-export", desc: "Export consent records for regulatory requests. JSON, CSV, or text." },
    ],
  },
  {
    name: "Developer",
    icon: "⚡",
    skills: [
      { cmd: "/code-review", desc: "Security-focused code review. OWASP top 10 checks." },
      { cmd: "/sbom", desc: "Software bill of materials. Dependency audit and CVE scan." },
      { cmd: "/secrets-scan", desc: "Scan repo for leaked credentials, tokens, and API keys." },
      { cmd: "/iac-scan", desc: "Infrastructure-as-code review. Docker and Terraform checks." },
    ],
  },
  {
    name: "Enterprise",
    icon: "🏢",
    skills: [
      { cmd: "/contract-review", desc: "Review vendor contracts for privacy and data residency clauses." },
      { cmd: "/vendor-risk", desc: "Vendor risk assessment. Third-party data handling evaluation." },
      { cmd: "/ai-governance", desc: "AI governance framework. Model cards, bias checks, audit trails." },
      { cmd: "/whistleblower", desc: "Anonymous reporting channel. Encrypted intake and triage." },
    ],
  },
  {
    name: "System",
    icon: "🔧",
    skills: [
      { cmd: "/help", desc: "List all available skills and usage." },
      { cmd: "/status", desc: "Health check. Container, network, audit chain, consent DB." },
      { cmd: "/demo", desc: "Interactive demo. Walk through NorthClaw capabilities." },
      { cmd: "/egress", desc: "Manage network allowlist. Add or remove permitted domains." },
      { cmd: "/new-skill", desc: "Create new skills from a template. Extend without touching core." },
    ],
  },
];

const STATS = [
  { value: "5", label: "Security layers" },
  { value: "<5K", label: "Lines of code" },
  { value: "3", label: "Privacy laws built in" },
  { value: "0%", label: "Malicious skills" },
  { value: "219", label: "Tests passing" },
  { value: "0", label: "CVEs" },
];

// --- Components ---

function Bar({ score, max = 10, color, highlight }: { score: number; max?: number; color: string; highlight: boolean }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { setTimeout(() => setWidth((score / max) * 100), 100); }, [score, max]);
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${width}%`, backgroundColor: highlight ? color : "#4b5563", opacity: highlight ? 1 : 0.4, transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)" }} />
      </div>
      <span className="text-[11px] font-mono w-6 text-right" style={{ color: highlight ? "#e5e7eb" : "#6b7280" }}>{score}</span>
    </div>
  );
}

function FeatureCard({ num, title, desc, icon, index }: { num: string; title: string; desc: string; icon: string; index: number }) {
  return (
    <div className="group relative p-6 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-red-500/20 transition-all duration-500" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <span className="text-[11px] font-mono text-red-500/60 block mb-1">{num}</span>
          <span className="text-2xl">{icon}</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white mb-2 tracking-tight">{title}</h3>
          <p className="text-[13px] leading-relaxed text-gray-500">{desc}</p>
        </div>
      </div>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}

function CompareCard({ claw, sortKey }: { claw: typeof CLAWS[number]; sortKey: string }) {
  return (
    <div className={`p-4 rounded-lg border transition-all duration-300 ${claw.ours ? "border-red-500/40 bg-red-950/10" : "border-white/[0.06] bg-white/[0.02]"}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-sm font-semibold text-white">{claw.name}</span>
          {claw.ours && <span className="ml-2 text-[9px] font-medium bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded uppercase tracking-widest">Ours</span>}
        </div>
        <span className="text-[10px] font-mono text-gray-600">{claw.lang} · {claw.lines}</span>
      </div>
      <div className="space-y-2">
        {METRICS.map(m => (
          <div key={m.key}>
            <div className="text-[10px] text-gray-600 mb-0.5">{m.label}</div>
            <Bar score={(claw as Record<string, unknown>)[m.key] as number} color={claw.color} highlight={sortKey === m.key || claw.ours} />
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Main ---

export default function LandingPage() {
  const [sortKey, setSortKey] = useState("compliance");
  const [activeSection, setActiveSection] = useState("");
  const heroRef = useRef<HTMLElement>(null);

  const sorted = [...CLAWS].sort((a, b) => (b as Record<string, unknown>)[sortKey] as number - ((a as Record<string, unknown>)[sortKey] as number));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { threshold: 0.3 }
    );
    document.querySelectorAll("section[id]").forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-white" style={{
      background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 30%, #0a0a0f 100%)",
    }}>
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full" style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.04) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full" style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.02) 0%, transparent 70%)" }} />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.04]" style={{ backdropFilter: "blur(20px)", background: "rgba(10,10,15,0.85)" }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2">
              <span className="text-lg">🍁</span>
              <span className="text-sm font-semibold tracking-tight">
                <span className="text-gray-400">north</span><span className="text-red-500">claw</span>
              </span>
            </a>
            <div className="hidden md:flex items-center gap-5 ml-4">
              {["features", "compare", "security", "docs"].map(s => (
                <a key={s} href={`#${s}`} className={`text-[13px] transition-colors ${activeSection === s ? "text-white" : "text-gray-500 hover:text-gray-300"}`}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              ))}
              <Link href="/compliance" className="text-[13px] text-gray-500 hover:text-gray-300 transition-colors">
                Compliance
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <GitHubStars />
            <a href="#get-started" className="text-[12px] font-medium bg-red-600 hover:bg-red-500 text-white px-4 py-1.5 rounded-md transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" ref={heroRef} className="relative pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-6">
            <span className="text-[11px] text-red-400 font-medium">🇨🇦 The compliance-first claw variant</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-white">AI agents that pass</span><br />
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">your compliance audit</span>
          </h1>
          <p className="text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
            CASL consent management. PIPEDA audit trails. Default-deny networking.
            Forked from NanoClaw. Built for Canadian enterprise. Open source.
          </p>
          <div className="flex items-center justify-center gap-3 mb-16">
            <a href="#get-started" className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20">
              Get Started
            </a>
            <a href="https://github.com/ai-for-canadians/northclaw" target="_blank" rel="noopener" className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all hover:bg-white/[0.03]">
              View on GitHub →
            </a>
          </div>

          {/* Install snippet */}
          <div className="max-w-md mx-auto">
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-4 font-mono text-[13px] text-left">
              <div className="text-gray-600 mb-1"># Clone, setup, done</div>
              <div className="text-gray-300">
                <span className="text-red-400">$</span> gh repo fork ai-for-canadians/northclaw --clone
              </div>
              <div className="text-gray-300">
                <span className="text-red-400">$</span> cd northclaw && claude
              </div>
              <div className="text-gray-500 mt-1"># Then type: /setup</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/[0.04] py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-3 md:grid-cols-6 gap-6">
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl md:text-2xl font-bold text-red-400 font-mono">{s.value}</div>
              <div className="text-[10px] text-gray-600 uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">Architecture</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">Six layers between your data and the internet</h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">No other agent framework enforces Canadian privacy law. NorthClaw makes compliance automatic, not optional.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => <FeatureCard key={f.num} {...f} index={i} />)}
          </div>
        </div>
      </section>

      {/* Compare (ClearClaw) */}
      <section id="compare" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">ClearClaw</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">The honest comparison</h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">We built this. We&apos;re biased. We also show you the data.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {METRICS.map(m => (
              <button key={m.key} onClick={() => setSortKey(m.key)}
                className={`px-3 py-1.5 rounded text-[12px] transition-all ${sortKey === m.key ? "bg-red-500/15 text-red-400 border border-red-500/30" : "bg-white/[0.03] text-gray-500 border border-white/[0.06] hover:text-gray-300"}`}>
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {sorted.map(c => <CompareCard key={c.name} claw={c} sortKey={sortKey} />)}
          </div>

          <div className="mt-6 text-center">
            <Link href="/compare" className="text-[12px] text-red-400 hover:text-red-300 transition-colors underline underline-offset-4">
              See full comparison with all 8 variants →
            </Link>
          </div>

          <div className="mt-6 p-4 rounded-lg border border-white/[0.06] bg-white/[0.02]">
            <p className="text-[11px] text-gray-600 leading-relaxed">
              Scores reflect our assessment. OpenClaw has 13,729 skills, 20% flagged as malicious. ZeroClaw boots in 10ms on 8MB of RAM, but the real bottleneck for agent tasks is API latency, not local compute. IronClaw has WASM sandboxing that can prove agent behavior cryptographically. Nobody needs that for sending follow-up emails. NorthClaw competes on compliance and trust, not on startup milliseconds.
            </p>
          </div>
        </div>
      </section>

      {/* Security architecture */}
      <section id="security" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">Security Model</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">What happens when an agent gets prompt-injected?</h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">In OpenClaw: it exfiltrates your data. In NorthClaw: it can&apos;t reach the internet.</p>
          </div>

          <div className="space-y-3">
            {[
              { layer: "Container", desc: "Agent runs in sealed Docker container. Read-only filesystem. Seccomp syscall filtering. 120s hard timeout. Destroyed after use.", status: "Enforced" },
              { layer: "Network", desc: "Docker --internal network. No internet access. Credential proxy is the only path out. Even DNS is blocked.", status: "Default deny" },
              { layer: "Credentials", desc: "API keys never enter containers. OAuth tokens never enter containers. All external calls proxied through host.", status: "Isolated" },
              { layer: "Audit", desc: "Every action logged with SHA-256 hash chain. Append-only. Tamper detection via chain verification. Stored outside container reach.", status: "Immutable" },
              { layer: "Compliance", desc: "CASL consent gate runs on host. PIPEDA logging on host. Law 25 decision logging on host. Compromised agent cannot bypass.", status: "Host-level" },
            ].map((l, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:border-red-500/15 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <span className="text-[11px] font-mono font-bold text-red-400">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-semibold text-white">{l.layer}</span>
                    <span className="text-[9px] font-mono text-red-400/70 bg-red-500/10 px-2 py-0.5 rounded uppercase">{l.status}</span>
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{l.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section id="get-started" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">Get Started</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4 tracking-tight">Three commands. Five minutes.</h2>
          <p className="text-gray-500 text-sm mb-10 max-w-md mx-auto">Clone the repo, run setup, connect Slack. Claude Code handles everything else.</p>

          <div className="max-w-lg mx-auto rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 text-left font-mono text-[13px] space-y-4">
            <div>
              <div className="text-gray-600 text-[11px] mb-1"># 1. Fork and clone</div>
              <div className="text-gray-300"><span className="text-red-400">$</span> gh repo fork ai-for-canadians/northclaw --clone</div>
              <div className="text-gray-300"><span className="text-red-400">$</span> cd northclaw</div>
            </div>
            <div>
              <div className="text-gray-600 text-[11px] mb-1"># 2. Setup (Claude Code handles deps, Docker, auth)</div>
              <div className="text-gray-300"><span className="text-red-400">$</span> claude</div>
              <div className="text-gray-500">{">"} /setup</div>
            </div>
            <div>
              <div className="text-gray-600 text-[11px] mb-1"># 3. Connect Slack</div>
              <div className="text-gray-500">{">"} /add-slack</div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <a href="https://github.com/ai-for-canadians/northclaw" target="_blank" rel="noopener" className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all">
              View on GitHub
            </a>
            <a href="#docs" className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all">
              Read the Docs
            </a>
          </div>
        </div>
      </section>

      {/* Docs preview */}
      <section id="docs" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">Documentation</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">Built-in skills for real work</h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">19 skills across compliance, development, enterprise, and system operations. Each is a SKILL.md file — add your own without touching core.</p>
          </div>
          <div className="space-y-8">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{cat.icon}</span>
                  <h3 className="text-sm font-semibold text-white tracking-tight">{cat.name}</h3>
                  <span className="text-[10px] font-mono text-gray-600 bg-white/[0.04] px-2 py-0.5 rounded">{cat.skills.length}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.skills.map((s) => (
                    <div key={s.cmd} className="p-4 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:border-red-500/15 transition-colors">
                      <code className="text-[12px] font-mono text-red-400">{s.cmd}</code>
                      <p className="text-[12px] text-gray-500 mt-2 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[11px] font-mono text-red-500/60 uppercase tracking-widest">Built by</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4 tracking-tight">AI for Canadians</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto leading-relaxed mb-8">
            NorthClaw is built by AIFC, founded by Patrick Farrar. AI Entrepreneur in Residence at DMZ, Canada&apos;s #1 ranked university incubator.
            500+ Canadian ecosystem partnerships. $18M+ in funding enabled. 90+ web applications. 30+ custom AI tools delivered.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-[11px] text-gray-600 uppercase tracking-wider">
            <span>DMZ</span>
            <span>·</span>
            <span>Genome Atlantic</span>
            <span>·</span>
            <span>TELUS</span>
            <span>·</span>
            <span>Communitech</span>
            <span>·</span>
            <span>Propel ICT</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🍁</span>
            <span className="text-sm"><span className="text-gray-500">north</span><span className="text-red-500">claw</span></span>
            <span className="text-[11px] text-gray-700 ml-2">Compliant AI agents. Canadian infrastructure.</span>
          </div>
          <div className="flex items-center gap-5 text-[12px] text-gray-600">
            <a href="https://github.com/ai-for-canadians/northclaw" className="hover:text-gray-300 transition-colors">GitHub</a>
            <a href="#docs" className="hover:text-gray-300 transition-colors">Docs</a>
            <Link href="/compare" className="hover:text-gray-300 transition-colors">ClearClaw</Link>
            <Link href="/compliance" className="hover:text-gray-300 transition-colors">Compliance</Link>
            <a href="https://aiforcanadians.org" className="hover:text-gray-300 transition-colors">AIFC</a>
          </div>
          <div className="text-[10px] text-gray-700">MIT License · March 2026</div>
        </div>
      </footer>
    </div>
  );
}
