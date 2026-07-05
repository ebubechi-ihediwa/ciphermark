"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="crypto-card p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#c6ff00] mx-auto mb-4" />
        <div className="text-lg font-semibold text-white mb-2">Request received</div>
        <p className="text-sm text-gray-400">
          We&apos;ll get back to you within one business day. For anything urgent,
          email{" "}
          <a href="mailto:hello@ghostguard.com" className="text-[#c6ff00] hover:underline">
            hello@ghostguard.com
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="crypto-card p-8 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-gray-500 mb-2 block">Full name</label>
          <input
            required
            type="text"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c6ff00]/50"
            placeholder="Jane Okafor"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-2 block">Work email</label>
          <input
            required
            type="email"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c6ff00]/50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">Company</label>
        <input
          type="text"
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c6ff00]/50"
          placeholder="Company Ltd"
        />
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">What are you looking for?</label>
        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c6ff00]/50">
          <option>Request a demo</option>
          <option>Join the beta waitlist</option>
          <option>Enterprise / government pricing</option>
          <option>Security &amp; compliance questions</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">Message</label>
        <textarea
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c6ff00]/50"
          placeholder="Tell us about your team and what you're trying to solve."
        />
      </div>

      <button type="submit" className="crypto-btn-primary px-6 py-3 text-sm w-full sm:w-fit">
        Send Request
      </button>
    </form>
  );
}
