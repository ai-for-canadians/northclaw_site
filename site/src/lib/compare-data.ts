export interface Claw {
  name: string;
  slug: string;
  lang: string;
  lines: string;
  security: number;
  compliance: number;
  performance: number;
  ecosystem: number;
  audit: number;
  sovereignty: number;
  ours: boolean;
  color: string;
  description: string;
  securityModel: string;
}

export interface Metric {
  key: keyof Pick<Claw, "security" | "compliance" | "performance" | "audit" | "sovereignty" | "ecosystem">;
  label: string;
}

export const METRICS: Metric[] = [
  { key: "security", label: "Security" },
  { key: "compliance", label: "Compliance" },
  { key: "performance", label: "Performance" },
  { key: "audit", label: "Auditability" },
  { key: "sovereignty", label: "Sovereignty" },
  { key: "ecosystem", label: "Ecosystem" },
];

export const CLAWS: Claw[] = [
  {
    name: "NorthClaw",
    slug: "northclaw",
    lang: "TS",
    lines: "<5K",
    security: 9.5,
    compliance: 10,
    performance: 8,
    ecosystem: 6,
    audit: 10,
    sovereignty: 9,
    ours: true,
    color: "#ef4444",
    description: "Compliance-first AI agent framework for Canadian enterprise. CASL consent management, PIPEDA audit trails, default-deny networking. Forked from NanoClaw.",
    securityModel: "Five-layer security: container isolation (read-only rootfs, seccomp, no-new-privileges), default-deny egress (Docker --internal), credential proxy (keys never enter containers), SHA-256 hash-chain audit log, host-level CASL/PIPEDA compliance gate.",
  },
  {
    name: "NanoClaw",
    slug: "nanoclaw",
    lang: "TS",
    lines: "~3.9K",
    security: 7,
    compliance: 1,
    performance: 8,
    ecosystem: 5,
    audit: 10,
    sovereignty: 3,
    ours: false,
    color: "#8b5cf6",
    description: "Minimal TypeScript agent framework. Clean architecture, excellent audit logging, small footprint. The upstream fork that NorthClaw is built on.",
    securityModel: "Container-based isolation with audit logging. No compliance layer, no egress controls, no credential proxy. Security depends on operator configuration.",
  },
  {
    name: "OpenClaw",
    slug: "openclaw",
    lang: "TS",
    lines: "~430K",
    security: 3,
    compliance: 1,
    performance: 4,
    ecosystem: 10,
    audit: 1,
    sovereignty: 2,
    ours: false,
    color: "#f59e0b",
    description: "The largest agent framework ecosystem. 13,729 community skills, massive adoption. Prioritizes extensibility over security.",
    securityModel: "No container isolation by default. Skills execute in the host process with full network access. 20% of community skills flagged as potentially malicious. No audit trail. No egress controls.",
  },
  {
    name: "ZeroClaw",
    slug: "zeroclaw",
    lang: "Rust",
    lines: "~15K",
    security: 8.5,
    compliance: 1,
    performance: 10,
    ecosystem: 6,
    audit: 7,
    sovereignty: 4,
    ours: false,
    color: "#10b981",
    description: "Performance-optimized Rust agent framework. 10ms cold boot, 8MB RAM footprint. Built for edge and IoT deployments.",
    securityModel: "Rust memory safety, sandboxed execution, capability-based permissions. Good audit logging. No compliance layer. Performance-first design means security is strong but sovereignty and compliance are afterthoughts.",
  },
  {
    name: "IronClaw",
    slug: "ironclaw",
    lang: "Rust",
    lines: "~12K",
    security: 10,
    compliance: 1,
    performance: 7,
    ecosystem: 3,
    audit: 8,
    sovereignty: 6,
    ours: false,
    color: "#6366f1",
    description: "Security-maximalist Rust framework. WASM sandboxing with cryptographic proof of agent behavior. Designed for high-assurance environments.",
    securityModel: "WASM sandbox with formal verification. Cryptographic proof of every agent action. Capability-based security model. Strongest technical security of any framework — but no compliance awareness. Overkill for business automation.",
  },
  {
    name: "NemoClaw",
    slug: "nemoclaw",
    lang: "Python",
    lines: "~20K",
    security: 7,
    compliance: 2,
    performance: 5,
    ecosystem: 7,
    audit: 5,
    sovereignty: 7,
    ours: false,
    color: "#84cc16",
    description: "Python-native agent framework with NVIDIA integration. Strong GPU support, decent ecosystem. Some sovereignty awareness through deployment configuration.",
    securityModel: "Process-level isolation, API key management, basic audit logging. Some data residency controls through deployment configuration. No built-in compliance layer. Security is reasonable but not the primary focus.",
  },
  {
    name: "PicoClaw",
    slug: "picoclaw",
    lang: "Go",
    lines: "<10K",
    security: 7.5,
    compliance: 1,
    performance: 9,
    ecosystem: 4,
    audit: 6,
    sovereignty: 3,
    ours: false,
    color: "#06b6d4",
    description: "Ultra-lightweight Go agent framework for IoT and edge. Single binary under 10MB. Designed for constrained environments where resources are scarce.",
    securityModel: "Go memory safety, minimal attack surface due to small codebase. Basic sandboxing via OS-level constraints. No compliance layer, no audit chain, no egress controls. Security through simplicity.",
  },
  {
    name: "Nanobot",
    slug: "nanobot",
    lang: "Python",
    lines: "~4K",
    security: 5,
    compliance: 1,
    performance: 6,
    ecosystem: 8,
    audit: 3,
    sovereignty: 2,
    ours: false,
    color: "#f472b6",
    description: "Educational Python agent framework. Excellent documentation, gentle learning curve. Designed for teaching AI agent concepts, not production deployment.",
    securityModel: "Minimal security model — designed for learning, not production. No container isolation, no egress controls, no audit trail. Relies on the developer to implement security. Great for understanding agent patterns, not for handling real data.",
  },
];

export function getClawBySlug(slug: string): Claw | undefined {
  return CLAWS.find((c) => c.slug === slug);
}

export function getNorthClaw(): Claw {
  return CLAWS.find((c) => c.ours)!;
}

export function getCompetitors(): Claw[] {
  return CLAWS.filter((c) => !c.ours);
}
