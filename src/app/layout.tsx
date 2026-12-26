import type { Metadata } from "next";
import "./globals.css";
import { ComplianceProvider } from "@/lib/store";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "ComplianceShield AI — SMB Cybersecurity Compliance Copilot",
  description:
    "AI-assisted cybersecurity compliance automation copilot helping SMBs achieve SOC 2, ISO 27001:2022, GDPR, HIPAA, CMMC 2.0, Cyber Insurance, and Bangladesh PDPA 2026 / BB ICT v4.0 readiness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ComplianceProvider>
          <AppShell>{children}</AppShell>
        </ComplianceProvider>
      </body>
    </html>
  );
}
