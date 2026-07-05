import type { Metadata } from "next";
import { Mail, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — GhostGuard",
  description: "Request a demo, join the beta waitlist, or talk to GhostGuard about enterprise workforce security.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a demo"
        body="Tell us about your team and we'll show you GhostGuard running on real workforce data."
      />
      <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="flex flex-col gap-5">
          <div className="crypto-card p-6">
            <Mail className="w-5 h-5 text-[#c6ff00] mb-3" />
            <div className="text-sm font-semibold text-white mb-1">Email us directly</div>
            <a href="mailto:hello@ghostguard.com" className="text-sm text-gray-400 hover:text-white">
              hello@ghostguard.com
            </a>
          </div>
          <div className="crypto-card p-6">
            <Clock className="w-5 h-5 text-[#c6ff00] mb-3" />
            <div className="text-sm font-semibold text-white mb-1">Response time</div>
            <p className="text-sm text-gray-400">Within one business day, Lagos time (WAT).</p>
          </div>
        </div>
      </section>
    </>
  );
}
