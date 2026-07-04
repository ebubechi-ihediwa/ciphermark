import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CipherMark — Trusted Platform for Workforce Security Intelligence",
  description:
    "CipherMark uses facial recognition, GPS intelligence, and behavioral analytics to eliminate ghost workers, verify attendance in real time, and detect anomalies before payroll runs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased bg-[#050505] text-white">
        <Header />
        <main className="pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
