import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "RoomaKita.id - Platform Proptech & Kemitraan Properti Saloka",
  description: "Platform proptech terintegrasi Saloka untuk jual beli rumah, simulasi KPR, transparansi escrow 8 tahap, dan komisi jaringan referral berjenjang 5-level.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

import { CsAiAssistant } from "@/components/modules/CsAiAssistant";
import { cn } from "@/lib/utils";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={cn("h-full", "antialiased", "overflow-x-hidden", "w-full", "max-w-full", "font-sans", geist.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="min-h-full w-full max-w-full overflow-x-hidden flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans text-sm selection:bg-[#F8FAFC] selection:text-[#006397]">
        {children}
        <CsAiAssistant />
      </body>
    </html>
  );
}
