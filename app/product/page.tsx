import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Features from "@/components/Features";
import ProductVisuals from "@/components/ProductVisuals";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Product — CipherMark",
  description:
    "AI facial recognition check-in, GPS geofencing, anomaly detection, and automated payroll reports — the CipherMark product, feature by feature.",
};

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="Everything you need to verify a workforce"
        body="One platform for biometric check-in, location verification, fraud detection, and payroll-ready reporting."
      />
      <Features />
      <HowItWorks />
      <ProductVisuals />
      <Pricing />
      <ContactCTA />
    </>
  );
}
