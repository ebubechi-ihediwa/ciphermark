import { Lock, ShieldCheck, FileCheck2, UserCheck } from "lucide-react";

const commitments = [
  {
    icon: Lock,
    title: "Encrypted at rest and in transit",
    body: "Facial embeddings are encrypted and stored separately from personally identifiable records — never as raw images.",
  },
  {
    icon: UserCheck,
    title: "Consent-first enrollment",
    body: "Employees explicitly consent to biometric enrollment before onboarding, and can request data deletion in line with applicable law.",
  },
  {
    icon: ShieldCheck,
    title: "Purpose-limited by design",
    body: "Biometric data is used only for attendance and identity verification — never sold, shared, or repurposed for any third party.",
  },
  {
    icon: FileCheck2,
    title: "Built toward NDPA alignment",
    body: "Our data handling is designed to align with Nigeria's Data Protection Act (NDPA 2023) and comparable regimes across our launch markets.",
  },
];

export default function TrustCompliance() {
  return (
    <section id="trust" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Trust &amp; Compliance</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Biometric data deserves stricter rules than a login password
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          GhostGuard processes facial and location data on real employees
          across enterprise and government sites. We treat data protection as
          core infrastructure, not an afterthought.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {commitments.map(({ icon: Icon, title, body }) => (
          <div key={title} className="crypto-card p-6">
            <Icon className="w-6 h-6 text-[#c6ff00] mb-4" strokeWidth={2} />
            <div className="text-sm font-semibold text-white mb-2">{title}</div>
            <p className="text-gray-400 text-xs leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <div className="crypto-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          GhostGuard Ltd is a registered company in Nigeria. Read our{" "}
          <a href="/privacy" className="text-[#c6ff00] hover:underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/terms" className="text-[#c6ff00] hover:underline">
            Terms of Use
          </a>
          .
        </p>
        <a href="/contact" className="crypto-btn-outline px-6 py-2.5 text-sm whitespace-nowrap">
          Request Security Overview
        </a>
      </div>
    </section>
  );
}
