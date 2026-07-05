import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Use — GhostGuard",
  description: "The terms governing use of the GhostGuard workforce security platform.",
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: [
      "By accessing or using GhostGuard, you agree to these Terms of Use. If you are using GhostGuard on behalf of an organization, you are agreeing on that organization's behalf, and 'you' refers to that organization.",
    ],
  },
  {
    title: "2. Who this service is for",
    body: [
      "GhostGuard is provided to employers and organizations (\"Customers\") to verify attendance and identity for their workforce. Individual employees interact with the platform through their employer's account and are bound by their employer's use of the service.",
    ],
  },
  {
    title: "3. Customer responsibilities",
    body: [
      "Customers are responsible for obtaining valid, informed consent from employees before enrolling their biometric data, and for complying with applicable labor and data protection law in their jurisdiction.",
      "Customers must not use GhostGuard for any purpose beyond legitimate workforce attendance and security verification.",
    ],
  },
  {
    title: "4. Service availability",
    body: [
      "We aim for high availability but do not guarantee uninterrupted access. Scheduled maintenance and updates will be communicated where practical. GhostGuard is provided \"as is\" during the current beta and early-access phase, without warranties of any kind beyond those required by law.",
    ],
  },
  {
    title: "5. Data ownership",
    body: [
      "Customers retain ownership of the attendance, biometric, and location data generated through their use of GhostGuard. GhostGuard acts as a processor of this data on the Customer's behalf, as described in our Privacy Policy.",
    ],
  },
  {
    title: "6. Acceptable use",
    body: [
      "You may not attempt to reverse-engineer the facial recognition or anomaly detection models, circumvent geofencing or liveness checks, or use the platform to surveil individuals outside the scope of workforce attendance verification.",
    ],
  },
  {
    title: "7. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, GhostGuard Ltd is not liable for indirect, incidental, or consequential damages arising from use of the platform, including payroll decisions made based on platform data.",
    ],
  },
  {
    title: "8. Termination",
    body: [
      "Either party may terminate the service agreement as set out in the applicable order form or, absent one, with 30 days' written notice. Upon termination, Customer data will be made available for export for a limited period before deletion.",
    ],
  },
  {
    title: "9. Governing law",
    body: ["These terms are governed by the laws of the Federal Republic of Nigeria."],
  },
  {
    title: "10. Changes to these terms",
    body: [
      "We may update these terms as the product evolves. Material changes will be communicated to active Customers before taking effect.",
    ],
  },
  {
    title: "11. Contact",
    body: ["Questions about these terms can be sent to hello@ghostguard.com."],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" body="Last updated: July 2026" />
      <section className="py-16 px-6 max-w-3xl mx-auto flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg font-semibold text-white mb-4">{s.title}</h2>
            <ul className="flex flex-col gap-3">
              {s.body.map((line) => (
                <li key={line} className="text-sm text-gray-400 leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
