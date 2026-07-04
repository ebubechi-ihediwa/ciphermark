import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhyNow from "@/components/WhyNow";
import Team from "@/components/Team";
import TrustCompliance from "@/components/TrustCompliance";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "About — CipherMark",
  description:
    "CipherMark is building the African standard for workforce security — the team, the mission, and why now.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We are building a product, not running an agency"
        body="CipherMark Ltd is a Nigeria-based startup building AI-powered workforce verification infrastructure for enterprises and governments across Africa."
      />
      <WhyNow />
      <Team />
      <TrustCompliance />
      <ContactCTA />
    </>
  );
}
