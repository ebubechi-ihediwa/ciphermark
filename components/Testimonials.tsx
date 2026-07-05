const quotes = [
  {
    name: "Kathryn Murphy",
    role: "HR Director, Lagos Construction Group",
    quote:
      "GhostGuard cut our ghost worker incidents by 90% in the first quarter. Payroll reconciliation went from days to minutes.",
  },
  {
    name: "Jassir Pingle",
    role: "Operations Lead, SecureGuard Nigeria",
    quote:
      "The GPS geofencing alone saved us thousands monthly. Our field teams finally have accountability we can trust.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="grid md:grid-cols-2 gap-5">
        {quotes.map((q) => (
          <div key={q.name} className="crypto-card p-8">
            <p className="text-lg text-white leading-relaxed mb-6">&ldquo;{q.quote}&rdquo;</p>
            <div className="text-sm font-semibold text-white">{q.name}</div>
            <div className="text-xs text-gray-500">{q.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
