const facts = [
  {
    title: "Target users",
    body: "Corporates, government agencies, construction firms, healthcare facilities, and security companies.",
  },
  {
    title: "Launch markets",
    body: "Nigeria, Ghana, Kenya, and South Africa, with Nigeria as the initial focus.",
  },
  {
    title: "Revenue model",
    body: "SaaS priced per location and per-employee seat, plus enterprise contracts and payroll API integrations.",
  },
  {
    title: "Growth plan",
    body: "Nigeria enterprise and government pilots, then West Africa expansion, then pan-African rollout with payroll-provider partnerships.",
  },
];

export default function Market() {
  return (
    <section id="market" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Market Opportunity</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          An 18% CAGR HR tech opportunity
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          The African HR tech market is growing at an estimated 18% CAGR, driven
          by digitization of payroll and workforce management across
          enterprises and government.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {facts.map((f) => (
          <div key={f.title} className="crypto-card p-6">
            <div className="text-sm font-semibold text-white mb-3">{f.title}</div>
            <p className="text-sm text-gray-400 leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
