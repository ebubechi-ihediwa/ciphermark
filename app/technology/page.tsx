import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AITechnology from "@/components/AITechnology";
import Infrastructure from "@/components/Infrastructure";
import TrustCompliance from "@/components/TrustCompliance";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Technology — CipherMark",
  description:
    "The AI models, GPU inference stack, and cloud infrastructure behind CipherMark's real-time biometric verification.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="The engine behind every check-in"
        body="Facial recognition, anomaly detection, and geofencing — running on GPU-accelerated inference and cloud infrastructure built to scale."
      />
      <AITechnology />
      <Infrastructure />
      <TrustCompliance />
      <ContactCTA />
    </>
  );
}
