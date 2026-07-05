import { CheckCircle2 } from "lucide-react";

const promises = [
  "Eliminate ghost workers with biometric verification",
  "GPS-lock every check-in to verified worksites",
  "Detect fraud patterns before payroll runs",
  "Automate HR reporting across all locations",
];

export default function Solution() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="crypto-label mb-4">The Solution</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
            Cloud workforce intelligence
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-8">
            GhostGuard provides AI-powered facial recognition check-in,
            GPS-verified attendance, real-time anomaly detection, and
            automated payroll-ready reports — all from one dashboard.
          </p>
        </div>

        <div className="grid gap-4">
          {promises.map((p) => (
            <div key={p} className="crypto-card p-5 flex items-start gap-4">
              <CheckCircle2 className="w-5 h-5 text-[#c6ff00] shrink-0 mt-0.5" />
              <span className="text-white font-medium">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
