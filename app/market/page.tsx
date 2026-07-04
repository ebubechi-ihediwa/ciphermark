import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Market from "@/components/Market";
import Traction from "@/components/Traction";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Market — CipherMark",
  description:
    "CipherMark's target market, launch countries, revenue model, and early enterprise traction across Africa.",
};

export default function MarketPage() {
  return (
    <>
      <PageHero
        eyebrow="Market"
        title="Built for Africa's formalizing workforce"
        body="A focused go-to-market across Nigeria, Ghana, Kenya, and South Africa — not a 'for everyone' pitch."
      />
      <Market />
      <Traction />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
