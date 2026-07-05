import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="crypto-card crypto-page-bg !max-w-none rounded-3xl px-8 py-16 text-center">
        <p className="crypto-label mb-4">Get Started</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
          Completely secure your workforce
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-xl mx-auto">
          Join 320+ enterprises on our beta waitlist. Request a demo and see
          GhostGuard in action.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5 mb-6">
          <Link href="/contact" className="crypto-btn-primary px-8 py-3.5 text-base">
            Get Started
          </Link>
          <Link href="/contact" className="crypto-btn-outline px-8 py-3.5 text-base">
            Request Demo
          </Link>
        </div>
        <p className="text-sm text-gray-500">hello@ghostguard.com</p>
      </div>
    </section>
  );
}
