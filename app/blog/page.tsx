import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Blog — CipherMark",
  description: "Insights on workforce security, biometric verification, and payroll fraud prevention across Africa.",
};

const posts = [
  {
    title: "Ghost workers aren't a rumor — they're a line item",
    excerpt:
      "Every payroll audit that goes looking for ghost workers finds them. The pattern is always the same: manual attendance, no cross-site verification, and reconciliation that happens too late to matter. Here's why detection has to happen at check-in, not at month-end.",
    date: "March 2026",
    readTime: "4 min read",
  },
  {
    title: "What 'liveness detection' actually stops",
    excerpt:
      "Facial recognition alone isn't fraud-proof — a photo held up to a camera can fool a naive matcher. Liveness detection is the difference between verifying a person and verifying a picture of one. We break down how CipherMark's anti-spoofing layer works.",
    date: "February 2026",
    readTime: "3 min read",
  },
  {
    title: "Why geofencing has to be enforced server-side",
    excerpt:
      "Client-side GPS checks can be spoofed by anyone with a mock-location app. Server-side geofence validation, cross-referenced against device and network signals, is what makes a 'GPS-verified check-in' claim actually true.",
    date: "January 2026",
    readTime: "3 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Workforce security, explained"
        body="Notes on biometric verification, fraud detection, and building AI infrastructure for African enterprises."
      />
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="flex flex-col gap-5 mb-16">
          {posts.map((post) => (
            <article key={post.title} className="crypto-card p-8">
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                <span>{post.date}</span>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-xl font-semibold text-white mb-3">{post.title}</h2>
              <p className="text-sm text-gray-400 leading-relaxed">{post.excerpt}</p>
            </article>
          ))}
        </div>

        <div className="crypto-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-base font-semibold text-white mb-1">
              Never miss an update about us
            </div>
            <p className="text-sm text-gray-400">Subscribe to workforce security insights.</p>
          </div>
          <form className="flex w-full sm:w-auto gap-3">
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c6ff00]/50 w-full sm:w-64"
            />
            <button type="submit" className="crypto-btn-primary px-6 py-2.5 text-sm whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
