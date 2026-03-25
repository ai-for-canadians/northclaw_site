import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 text-white"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 30%, #0a0a0f 100%)",
      }}
    >
      <div className="text-center max-w-md">
        <span className="text-6xl mb-6 block">🍁</span>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          <span className="text-gray-400">404</span>
        </h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          This page doesn&apos;t exist. Unlike our compliance controls, which
          definitely do.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all"
          >
            Back to Home
          </Link>
          <Link
            href="/compare"
            className="border border-white/[0.1] hover:border-white/[0.2] text-gray-300 text-sm font-medium px-6 py-2.5 rounded-lg transition-all"
          >
            ClearClaw
          </Link>
        </div>
      </div>
    </div>
  );
}
