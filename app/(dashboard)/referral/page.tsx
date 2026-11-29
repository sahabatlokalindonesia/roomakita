"use client";

import React, { useState } from "react";
import { ReferralTreeVisualizer } from "@/components/modules/ReferralTreeVisualizer";
import { formatRupiah } from "@/lib/format";
import {
  Copy,
  Check,
  Layers,
} from "lucide-react";

export default function ReferralNetworkPage() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://roomakita.id/ref/RMK-AG-88219";

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downlineMembers = [
    { name: "Budi Santoso", id: "RMK-MB-1002", level: 1, role: "Agency Partner", closings: 4, commissionGross: 14200000, npwp: true },
    { name: "Dina Safitri", id: "RMK-MB-1015", level: 2, role: "Member Konsumen", closings: 2, commissionGross: 7800000, npwp: true },
    { name: "Andi Prasetyo", id: "RMK-MB-1029", level: 2, role: "Member Konsumen", closings: 1, commissionGross: 3900000, npwp: false },
    { name: "Reza Rahardian", id: "RMK-MB-1044", level: 3, role: "Mitra Mandiri", closings: 2, commissionGross: 3450000, npwp: true },
    { name: "Anisa Permata", id: "RMK-MB-1081", level: 4, role: "Member Konsumen", closings: 1, commissionGross: 1150000, npwp: true },
    { name: "Eko Purwanto", id: "RMK-MB-1099", level: 5, role: "Member Konsumen", closings: 1, commissionGross: 850000, npwp: false },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header and Referral Link Banner */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F8FAFC] text-[#006397] border border-[#E2E8F0]">
              Jaringan Afiliasi
            </span>
            <span className="text-xs text-[#64748B]">Silsilah 5 Tingkat</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] tracking-tight">
            Jaringan Kemitraan & Pohon Referral 5-Level
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Bangun jaringan agen properti dan dapatkan pembagian 2% pool komisi properti hingga 5 tingkat.
          </p>
        </div>

        {/* Referral Link Box */}
        <div className="flex flex-col gap-1.5 w-full md:w-auto">
          <span className="text-xs font-semibold text-[#0F172A]">
            Tautan Referral Lisensi
          </span>
          <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-1">
            <code className="text-xs font-mono font-medium text-[#0099E5] px-2 truncate max-w-[200px] sm:max-w-xs">
              {referralLink}
            </code>
            <button
              onClick={handleCopyLink}
              type="button"
              className="px-2.5 py-1 rounded bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Tersalin!" : "Salin"}
            </button>
          </div>
        </div>
      </div>

      {/* 5-Level Commission Engine Interactive Visualizer */}
      <ReferralTreeVisualizer />

      {/* Downlines Audit Table */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-xs flex flex-col">
        <div className="p-5 flex items-center justify-between border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">
              Daftar Mitra Dalam Silsilah Lisensi (98 Anggota)
            </h3>
            <p className="text-xs text-[#64748B]">
              Semua member terverifikasi NIK dan terhubung ke pohon referral Saloka Core.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] text-[#475569] uppercase font-semibold text-[11px] border-b border-[#E2E8F0]">
                <th className="py-2.5 px-4">Tingkat Level</th>
                <th className="py-2.5 px-4">Nama Mitra & ID</th>
                <th className="py-2.5 px-4">Peran / Lisensi</th>
                <th className="py-2.5 px-4">Status Pajak (PPh21)</th>
                <th className="py-2.5 px-4 text-center">Closing Sukses</th>
                <th className="py-2.5 px-4 text-right">Akumulasi Komisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {downlineMembers.map((m, idx) => (
                <tr key={idx} className="hover:bg-[#F8FAFC]/70 transition-colors">
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F1F5F9] text-[#006397] border border-[#E2E8F0]">
                      Level {m.level}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#0F172A] block">{m.name}</span>
                    <span className="text-[11px] text-[#64748B]">{m.id}</span>
                  </td>
                  <td className="py-3 px-4 text-[#64748B]">{m.role}</td>
                  <td className="py-3 px-4">
                    {m.npwp ? (
                      <span className="text-emerald-800 font-medium bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px]">
                        PPh 2.5% (NPWP)
                      </span>
                    ) : (
                      <span className="text-amber-800 font-medium bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[11px]">
                        PPh 3.0% (Non-NPWP)
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center font-semibold text-[#0F172A] num-tabular">
                    {m.closings} Unit
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-[#0099E5] num-tabular">
                    {formatRupiah(m.commissionGross)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
