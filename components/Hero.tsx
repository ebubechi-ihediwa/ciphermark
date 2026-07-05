import Link from "next/link";
import { Play, ScanFace, MapPin, LayoutDashboard } from "lucide-react";

const heroCards = [
  { icon: ScanFace, label: "Biometric ID", tag: "Live" },
  { icon: MapPin, label: "Location Proof", tag: "Live" },
  { icon: LayoutDashboard, label: "Live Dashboard", tag: "Beta" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen crypto-page-bg flex flex-col items-center justify-center pt-20 pb-32 md:pb-40 overflow-hidden text-center">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <p className="crypto-label mb-6">Secured by biometrics. Powered by intelligence.</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.12] text-white tracking-tight mb-8">
          Trusted platform for workforce security
        </h1>
        <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          GhostGuard uses facial recognition, GPS intelligence, and behavioral
          analytics to eliminate ghost workers, verify attendance in real time,
          and detect anomalies before payroll runs.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/contact" className="crypto-btn-primary px-8 py-3.5 text-base">
            Get Started
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-3 text-white hover:text-[#c6ff00] transition-colors group"
          >
            <span className="crypto-play-btn group-hover:shadow-[0_0_20px_rgba(198,255,0,0.5)] transition-shadow">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </span>
            <span className="font-medium">How It Works</span>
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 mt-16">
        <div className="grid sm:grid-cols-3 gap-4">
          {heroCards.map(({ icon: Icon, label, tag }) => (
            <div key={label} className="crypto-card rounded-2xl p-5 flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-lg bg-[#c6ff00]/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#c6ff00]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{label}</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">
                  {tag}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
