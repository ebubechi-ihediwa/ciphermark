const stats = [
  {
    value: "Recurring",
    label:
      "Nigerian federal and state payroll audits have repeatedly uncovered tens of thousands of ghost workers, costing billions of naira monthly.",
  },
  {
    value: "12+ hrs",
    label: "HR teams spend per week reconciling manipulated attendance records.",
  },
  {
    value: "Undetected",
    label: "Security breaches at worksites without AI-powered monitoring.",
  },
];

export default function Problem() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">The Problem</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Workforce fraud is costing Africa billions
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Manual attendance systems are broken. Ghost workers, buddy punching,
          and payroll inflation demand a new standard.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="crypto-card p-6">
            <div className="text-2xl font-bold text-[#c6ff00] mb-3">{s.value}</div>
            <p className="text-gray-400 text-sm leading-relaxed">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
