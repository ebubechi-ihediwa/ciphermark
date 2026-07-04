const steps = [
  {
    n: "01",
    title: "Register Biometric Profile",
    body: "Employee registers face and device fingerprint securely during onboarding, with explicit consent captured.",
  },
  {
    n: "02",
    title: "Real-Time Verification",
    body: "AI verifies identity and GPS location at every check-in, in under a second.",
  },
  {
    n: "03",
    title: "Behavioral Monitoring",
    body: "The anomaly engine monitors patterns throughout the workday and flags deviations as they happen.",
  },
  {
    n: "04",
    title: "Automated Reporting",
    body: "An end-of-shift report is generated for HR and payroll — no manual reconciliation required.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">How It Works</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          From check-in to payroll, verified end to end
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((step) => (
          <div key={step.n} className="crypto-card p-6 relative">
            <div className="text-4xl font-black text-white/10 mb-4">{step.n}</div>
            <div className="text-base font-semibold text-white mb-2">{step.title}</div>
            <p className="text-sm text-gray-400 leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
