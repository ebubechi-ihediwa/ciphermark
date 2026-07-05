import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/roadmap", label: "Roadmap" },
    ],
  },
  {
    title: "Product",
    links: [
      { href: "/product", label: "Features" },
      { href: "/product#pricing", label: "Pricing" },
      { href: "/contact", label: "Get Started" },
    ],
  },
  {
    title: "Technology",
    links: [
      { href: "/technology", label: "AI Models" },
      { href: "/technology#infrastructure", label: "Infrastructure" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-gray-400 mt-4 max-w-xs leading-relaxed">
              Secured by biometrics. Powered by intelligence. AI-driven workforce
              verification for enterprises and governments across Africa.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-white mb-4">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; 2026 GhostGuard Ltd. All rights reserved.</p>
          <p>hello@ghostguard.com</p>
        </div>
      </div>
    </footer>
  );
}
