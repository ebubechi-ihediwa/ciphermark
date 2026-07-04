import Link from "next/link";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "Free Pilot",
    cadence: "up to 50 employees",
    features: ["GPS check-in", "Basic dashboard", "Email support"],
    highlight: false,
  },
  {
    name: "Business",
    price: "$8",
    cadence: "per employee / month",
    features: [
      "Unlimited sites",
      "Facial recognition check-in",
      "Anomaly alerts",
      "Payroll export",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual contract",
    features: [
      "Multi-country deployment",
      "CCTV analytics",
      "API access",
      "Dedicated support",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Pricing</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Pricing that scales with your workforce
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`crypto-card p-8 flex flex-col ${
              tier.highlight ? "border-[#c6ff00]/40" : ""
            }`}
          >
            {tier.highlight && (
              <span className="crypto-label mb-4 w-fit">Most Popular</span>
            )}
            <div className="text-lg font-semibold text-white mb-1">{tier.name}</div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-white">{tier.price}</span>
            </div>
            <div className="text-xs text-gray-500 mb-6">{tier.cadence}</div>

            <ul className="flex flex-col gap-3 mb-8 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                  <Check className="w-4 h-4 text-[#c6ff00]" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className={tier.highlight ? "crypto-btn-primary px-6 py-3 text-sm" : "crypto-btn-outline px-6 py-3 text-sm"}
            >
              {tier.name === "Enterprise" ? "Talk to Sales" : "Get Started"}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
