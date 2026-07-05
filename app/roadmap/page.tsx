import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Roadmap from "@/components/Roadmap";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Roadmap — GhostGuard",
  description: "What GhostGuard is building next, from biometric attendance to pan-African compliance tooling.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Roadmap"
        title="What we're building next"
        body="A staged path from core biometric attendance to a full compliance and analytics platform."
      />
      <Roadmap />
      <ContactCTA />
    </>
  );
}
