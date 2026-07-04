import { TrendingUp, Building2, ShieldAlert, Globe2 } from "lucide-react";

const drivers = [
  {
    icon: Building2,
    stat: "Digitizing fast",
    label:
      "African enterprises and government agencies are formalizing payroll and HR systems faster than their verification tools can keep up.",
  },
  {
    icon: ShieldAlert,
    stat: "Under audit pressure",
    label:
      "Finance ministries and enterprise boards are tightening scrutiny on payroll spend — accountability is now a compliance requirement, not a nice-to-have.",
  },
  {
    icon: Globe2,
    stat: "Multi-site by default",
    label:
      "Remote, field, and multi-location work is the norm, not the exception — making manual, single-site attendance systems obsolete.",
  },
  {
    icon: TrendingUp,
    stat: "GPU inference is cheap enough",
    label:
      "Real-time facial recognition at workforce scale is now affordable to run in production, not just in research labs.",
  },
];

export default function WhyNow() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Why Now</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          The verification gap is becoming impossible to ignore
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Africa&apos;s formal workforce is digitizing faster than its
          verification systems. CipherMark gives organizations the AI
          infrastructure to prove — in real time — that the person paid is the
          person who showed up.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {drivers.map(({ icon: Icon, stat, label }) => (
          <div key={stat} className="crypto-card p-6">
            <Icon className="w-6 h-6 text-[#c6ff00] mb-4" strokeWidth={2} />
            <div className="text-lg font-bold text-white mb-2">{stat}</div>
            <p className="text-gray-400 text-sm leading-relaxed">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
