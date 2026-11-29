"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INITIAL_PROPERTIES, DemoProperty, getSiteplanStats } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import {
  CheckCircle2,
  AlertTriangle,
  MapPin,
} from "lucide-react";

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<DemoProperty[]>(INITIAL_PROPERTIES);

  const toggleVerify = (id: string) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isVerified: !p.isVerified } : p
      )
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-1 pb-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F8FAFC] text-[#006397] border border-[#E2E8F0]">
            Verifikasi Legalitas
          </span>
          <span className="text-xs text-[#64748B]">Legalitas Properti Developer</span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] tracking-tight">
          Verifikasi Sertifikat & Legalitas Properti Developer
        </h1>
        <p className="text-xs text-[#64748B]">
          Validasi fisik sertifikat SHM/HGB, IMB/PBG, dan kelaikan agunan perbankan sebelum tayang di katalog publik RoomaKita.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-xs flex flex-col">
        <div className="p-4 border-b border-[#E2E8F0]">
          <h2 className="text-sm font-bold text-[#0F172A] tracking-tight">
            Daftar Properti Pengembang ({properties.length} Unit Terdaftar)
          </h2>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] text-[#475569] uppercase font-semibold text-[11px] border-b border-[#E2E8F0]">
                <th className="py-2.5 px-4">Unit & Pengembang</th>
                <th className="py-2.5 px-4">Tipe Sertifikat</th>
                <th className="py-2.5 px-4">Harga Unit</th>
                <th className="py-2.5 px-4">Status Verifikasi</th>
                <th className="py-2.5 px-4 text-right">Tindakan Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC]/70 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#0F172A] block leading-tight">{p.title}</span>
                    <span className="text-[11px] text-[#64748B]">{p.developer} • {getSiteplanStats(p.id).available}/{getSiteplanStats(p.id).total} kavling tersedia</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F1F5F9] text-[#005CE6] border border-[#E2E8F0]">
                      {p.certificateType}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-[#0F172A] num-tabular">
                    {formatRupiah(p.price)}
                  </td>
                  <td className="py-3 px-4">
                    {p.isVerified ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium text-[11px] border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Terverifikasi
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-medium text-[11px] border border-amber-200">
                        <AlertTriangle className="w-3 h-3 text-amber-600" /> Belum Verifikasi
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/listing/${p.id}/siteplan/builder`}
                        className="px-2.5 py-1.5 rounded-md text-xs font-semibold bg-[#F8FAFC] text-[#005CE6] hover:bg-[#005CE6] hover:text-white border border-[#005CE6]/20 transition-colors inline-flex items-center gap-1"
                      >
                        <MapPin className="w-3 h-3" /> Studio
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleVerify(p.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer shadow-2xs ${
                          p.isVerified
                            ? "bg-white text-rose-700 hover:bg-rose-50 border border-rose-200"
                            : "bg-[#005CE6] text-white hover:bg-[#0047B3]"
                        }`}
                      >
                        {p.isVerified ? "Cabut Status" : "Verifikasi Sertifikat"}
                      </button>
                    </div>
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
