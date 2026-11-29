import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#E2E8F0] py-8 px-4 md:px-8 mt-auto text-xs text-[#64748B]">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#0099E5] text-white flex items-center justify-center font-bold text-xs">
            RK
          </div>
          <span className="font-bold text-[#0F172A]">
            RoomaKita.id
          </span>
          <span>• Platform Proptech & Kemitraan Properti Saloka</span>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/catalog" className="hover:text-[#0F172A] transition-colors">
            Katalog Unit
          </Link>
          <Link href="/referral" className="hover:text-[#0F172A] transition-colors">
            Skema Komisi 5-Level
          </Link>
          <Link href="/approvals" className="hover:text-[#0F172A] transition-colors">
            Konsol Four-Eyes
          </Link>
          <Link href="/coretax" className="hover:text-[#0F172A] transition-colors">
            Pajak CoreTax
          </Link>
        </div>

        <span>
          © 2026 PT RoomaKita Digital Nusantara & Saloka Group.
        </span>
      </div>
    </footer>
  );
}
