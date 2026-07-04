const phases = [
  { phase: "Phase 1", title: "Biometric Attendance", done: true },
  { phase: "Phase 2", title: "Anomaly Engine", done: true },
  { phase: "Phase 3", title: "Payroll Integrations (Sage, QuickBooks)", done: false },
  { phase: "Phase 4", title: "Multi-Site Dashboard", done: false },
  { phase: "Phase 5", title: "CCTV Analytics", done: false },
  { phase: "Phase 6", title: "Compliance Module (Government / NGO)", done: false },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Roadmap</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Six phases to enterprise scale
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {phases.map((p) => (
          <div key={p.phase} className="crypto-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="crypto-label">{p.phase}</span>
              {p.done && (
                <span className="text-[10px] uppercase tracking-wider text-[#c6ff00] font-bold">
                  In progress
                </span>
              )}
            </div>
            <div className="text-base font-semibold text-white">{p.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
