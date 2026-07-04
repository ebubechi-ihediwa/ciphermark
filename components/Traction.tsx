const stats = [
  { value: "5", label: "Companies in pilot discussions" },
  { value: "320", label: "Admin dashboard beta signups" },
  { value: "2", label: "Letters of interest from Lagos security firms" },
  { value: "Live", label: "Facial recognition check-in module" },
];

export default function Traction() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Traction / MVP Status</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Early enterprise momentum
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Currently onboarding pilot conversations across Lagos and Abuja. MVP
          in active development — beta access opening soon for selected teams.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="crypto-card p-6 text-center">
            <div className="text-3xl font-bold text-[#c6ff00] mb-2">{s.value}</div>
            <div className="text-gray-400 text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
