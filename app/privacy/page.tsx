import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — GhostGuard",
  description: "How GhostGuard collects, uses, and protects biometric, location, and attendance data.",
};

const sections = [
  {
    title: "1. What data we collect",
    body: [
      "Facial biometric data captured at check-in, converted to a mathematical embedding — not stored as a raw photo library.",
      "GPS coordinates and geofence data at the moment of check-in and check-out.",
      "Device fingerprints, used to detect duplicate or shared devices.",
      "Attendance and shift records, including timestamps and site assignments.",
      "Standard account and contact information for administrators (name, work email, company).",
    ],
  },
  {
    title: "2. Why we collect it",
    body: [
      "To verify that the person checking in is who they claim to be.",
      "To confirm that check-ins occur at an authorized worksite.",
      "To detect anomalies such as duplicate identities, buddy punching, or irregular attendance patterns.",
      "To generate payroll-ready attendance reports for employers.",
    ],
  },
  {
    title: "3. Consent",
    body: [
      "Biometric enrollment requires explicit, informed consent from each employee before their first check-in. Employers using GhostGuard are responsible for obtaining and documenting this consent as part of onboarding, and GhostGuard provides the enrollment flow to support it.",
    ],
  },
  {
    title: "4. How we store and protect data",
    body: [
      "Facial embeddings are encrypted at rest and in transit, and stored separately from personally identifiable employee records.",
      "Access to biometric and location data is restricted to systems and personnel that require it to operate the service.",
      "Infrastructure runs on AWS, including encrypted storage (Amazon S3), a managed database (Amazon RDS), and authenticated access controls (Amazon Cognito).",
    ],
  },
  {
    title: "5. Data retention",
    body: [
      "Attendance and biometric data is retained for as long as an employer's account is active and as required for payroll, audit, or legal purposes. Employees may request deletion of their biometric data through their employer's administrator, subject to legal retention requirements.",
    ],
  },
  {
    title: "6. Data sharing",
    body: [
      "We do not sell, rent, or share biometric data with third parties for advertising or any purpose unrelated to attendance verification.",
      "Attendance data may be shared with an employer's designated payroll provider (e.g. Sage, QuickBooks) at the employer's direction.",
    ],
  },
  {
    title: "7. Your rights",
    body: [
      "Depending on your jurisdiction, you may have the right to access, correct, or request deletion of your data. Requests should be directed to your employer's GhostGuard administrator, or to hello@ghostguard.com if you are unsure who that is.",
    ],
  },
  {
    title: "8. Regulatory alignment",
    body: [
      "Our data handling practices are designed to align with Nigeria's Data Protection Act (NDPA 2023) and with comparable data protection regimes in our other launch markets. As we expand, we will update this policy to reflect additional jurisdiction-specific requirements.",
    ],
  },
  {
    title: "9. Changes to this policy",
    body: [
      "We will update this page when our data practices change materially, and update the date below accordingly.",
    ],
  },
  {
    title: "10. Contact",
    body: ["Questions about this policy can be sent to hello@ghostguard.com."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" body="Last updated: July 2026" />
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
