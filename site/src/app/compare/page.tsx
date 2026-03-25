import type { Metadata } from "next";
import ComparePageClient from "./ComparePageClient";

export const metadata: Metadata = {
  title: "ClearClaw — Honest Agent Framework Comparison",
  description:
    "Compare 8 agent frameworks across security, compliance, performance, auditability, sovereignty, and ecosystem. Honest scores. No spin.",
};

export default function ComparePage() {
  return <ComparePageClient />;
}
