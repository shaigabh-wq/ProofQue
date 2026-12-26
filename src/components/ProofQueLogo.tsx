export function ProofQueLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <div className="logo-3d relative h-16 w-16">
        <div
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-ink via-brass to-clay shadow-2xl"
          style={{
            transformStyle: "preserve-3d",
            animation: "spin3d 8s linear infinite",
          }}
        >
          <div className="absolute inset-1 flex items-center justify-center rounded-lg bg-paper/10 backdrop-blur-sm">
            <span className="text-2xl font-bold text-paper tracking-tighter" style={{ fontFamily: "Fraunces, serif" }}>
              PQ
            </span>
          </div>
        </div>
        <div className="absolute -inset-1 rounded-xl bg-brass/20 blur-md animate-pulse" />
      </div>
      <span className="ml-3 text-xl font-semibold text-ink tracking-tight">Proof Que</span>
    </div>
  );
}
