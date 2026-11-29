"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StageStepper } from "@/components/modules/StageStepper";
import { LedgerTable } from "@/components/modules/LedgerTable";
import {
  INITIAL_USERS,
  INITIAL_TRANSACTIONS,
  INITIAL_LEDGER_ENTRIES,
  INITIAL_PROPERTIES,
  getSiteplanStats,
} from "@/lib/data";
import {
  getAuthSession,
  USER_ACCOUNT,
  AuthSession,
  getSavedPropertyIds,
  getSavedKavlingIds,
} from "@/lib/auth";
import { formatRupiah } from "@/lib/format";
import {
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  UserPlus,
  ArrowDownToLine,
  Building,
  Layers,
  ChevronRight,
  Bookmark,
  MapPin,
} from "lucide-react";

export default function DashboardOverviewPage() {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<AuthSession>(USER_ACCOUNT);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedKavlings, setSavedKavlings] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    setSession(getAuthSession());
    setSavedIds(getSavedPropertyIds());
    setSavedKavlings(getSavedKavlingIds());
    const onAuthChanged = () => setSession(getAuthSession());
    const onFavChanged = () => {
      setSavedIds(getSavedPropertyIds());
      setSavedKavlings(getSavedKavlingIds());
    };
    window.addEventListener("auth-changed", onAuthChanged);
    window.addEventListener("favorites-changed", onFavChanged);
    return () => {
      window.removeEventListener("auth-changed", onAuthChanged);
      window.removeEventListener("favorites-changed", onFavChanged);
    };
  }, []);

  const currentSession = mounted ? session : USER_ACCOUNT;
  const isDeveloper = currentSession.role === "DEVELOPER";
  const user = INITIAL_USERS[0]; // Mochammad Sayyid fallback metrics
  const activeTrx = INITIAL_TRANSACTIONS[0]; // trx-88129 (SP3K_BANK)
  const activeProperty = INITIAL_PROPERTIES[0];

  const devCompany = currentSession.developerCompany || "PT Saloka Graha Perkasa";
  const ownedProperties = INITIAL_PROPERTIES.filter((p) => p.developer === devCompany);
  const devTotals = ownedProperties.reduce(
    (acc, p) => {
      const s = getSiteplanStats(p.id);
      return {
        total: acc.total + s.total,
        available: acc.available + s.available,
        reserved: acc.reserved + s.reserved,
        sold: acc.sold + s.sold,
      };
    },
    { total: 0, available: 0, reserved: 0, sold: 0 }
  );
  const savedProperties = INITIAL_PROPERTIES.filter((p) => savedIds.includes(p.id));

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Sub-header & Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-[#E2E8F0] gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] tracking-tight">
              Selamat Datang, {currentSession.fullName}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-[#F8FAFC] text-[#005CE6] border border-[#005CE6]/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#005CE6]" />
              {isDeveloper ? "Developer Partner Terverifikasi" : "Customer & Agency Partner"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="w-2 h-2 rounded-full bg-[#005CE6]" />
            <span>Sinkronisasi Saloka Core: Real-time Escrow Sync</span>
            <span className="text-[#CBD5E1]">•</span>
            <span>{currentSession.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/referral"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold border border-[#E2E8F0] shadow-xs transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5 text-[#0099E5]" />
            + Daftarkan Referral
          </Link>
          <Link
            href="/wallet"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            Tarik Saldo
          </Link>
        </div>
      </div>

      {/* 4 Flat Bento Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Saldo Dompet */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-col justify-between shadow-xs">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-[#64748B] font-medium">Total Saldo Dompet</span>
              <div className="text-xl font-bold text-[#0F172A] mt-1 num-tabular tracking-tight">
                {formatRupiah(user.walletBalance)}
              </div>
            </div>
            <div className="w-8 h-8 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#0099E5] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-col gap-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Vested & Siap Tarik
              </span>
              <Link href="/wallet" className="text-[#0099E5] font-semibold hover:underline text-[11px]">
                Tarik →
              </Link>
            </div>
            <span className="text-[11px] text-[#64748B]">BCA •••• 8291 (An. Mochammad Sayyid)</span>
          </div>
        </div>

        {/* Card 2: Escrow */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-col justify-between shadow-xs">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-[#64748B] font-medium">Komisi Pending & Escrow</span>
              <div className="text-xl font-bold text-[#0F172A] mt-1 num-tabular tracking-tight">
                {formatRupiah(user.pendingEscrow)}
              </div>
            </div>
            <div className="w-8 h-8 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-col gap-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-amber-800 font-medium">Tahap 4/8 SP3K Bank</span>
              <span className="text-[#64748B] text-[11px]">1 Unit Berjalan</span>
            </div>
            <div className="w-full bg-[#E2E8F0] h-1 rounded-full overflow-hidden">
              <div className="bg-[#0099E5] h-full w-1/2" />
            </div>
          </div>
        </div>

        {/* Card 3: Membership Status */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-col justify-between shadow-xs">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-[#64748B] font-medium">Status Kemitraan</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-[#0F172A]">Level 3</span>
                <span className="text-[10px] font-semibold bg-[#F1F5F9] text-[#006397] px-1.5 py-0.5 rounded border border-[#E2E8F0] uppercase">
                  Agency Active
                </span>
              </div>
            </div>
            <div className="w-8 h-8 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#0099E5] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-col gap-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Jaringan 5-Level</span>
              <span className="text-emerald-700 font-semibold">Aktif 98 Mitra</span>
            </div>
            <span className="text-[11px] text-[#64748B]">1 closing lagi ke Level 4</span>
          </div>
        </div>

        {/* Card 4: Unit Dibooking */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-col justify-between shadow-xs">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-[#64748B] font-medium">Unit Dibooking</span>
              <div className="text-xl font-bold text-[#0F172A] mt-1 tracking-tight">
                2 Unit Aktif
              </div>
            </div>
            <div className="w-8 h-8 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#FF7A00] flex items-center justify-center">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-col gap-1 text-xs">
            <span className="text-[11px] font-semibold text-[#FF7A00]">
              Tersisa 114 hari (Hold 6 Bln)
            </span>
            <span className="text-[11px] text-[#64748B] truncate">
              Grand Saloka (B3-12 & A1-04)
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left (8 cols) & Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Pipeline Stepper & Append-Only Ledger */}
        <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
          {/* Active Unit Booking Header + Stage Stepper */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E2E8F0] gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F8FAFC] text-[#006397] border border-[#E2E8F0]">
                    Unit Prioritas Saloka
                  </span>
                  <span className="text-xs text-[#64748B]">ID: SLK-GR-B3-12</span>
                </div>
                <h2 className="text-base font-bold text-[#0F172A] mt-1 tracking-tight">
                  {activeProperty.title}
                </h2>
                <p className="text-xs text-[#64748B]">
                  Developer: {activeProperty.developer} • Konsumen: Rudi Hermawan
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end">
                <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                  Hak Tahan 6 Bulan Aktif (Rp 300.000)
                </span>
                <span className="text-[11px] text-[#64748B] mt-0.5">
                  Kadaluarsa: 114 Hari Tersisa
                </span>
              </div>
            </div>

            {/* Linear Step Tracker */}
            <StageStepper
              currentStage={activeTrx.currentStage}
              transactionId={activeTrx.id}
              isInteractive={true}
            />
          </div>

          {/* Append-Only Ledger Table Module */}
          <LedgerTable
            entries={INITIAL_LEDGER_ENTRIES}
            userNpwp={user.npwp}
          />
        </div>

        {/* Right Column (4 cols): 5-Level Referral Summary & Quick Tools */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* 5-Level Referral Widget */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-4">
            <div className="flex items-start justify-between pb-3 border-b border-[#E2E8F0]">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#006397] uppercase tracking-tight bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]">
                  <Layers className="w-3 h-3" />
                  Komisi Berjenjang
                </span>
                <h3 className="text-sm font-bold text-[#0F172A] mt-1 tracking-tight">
                  Jaringan Referral 5-Level
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#64748B] block">Total Akumulasi</span>
                <span className="text-xs font-bold text-[#0F172A] num-tabular">
                  Rp 27.450.000
                </span>
              </div>
            </div>

            {/* High-density tier items */}
            <div className="flex flex-col gap-2">
              {[
                { lvl: 1, name: "Level 1 (Direct Agency)", rate: "50% Pool", members: 12, amount: "Rp 14.200.000" },
                { lvl: 2, name: "Level 2 (Mitra Lapangan)", rate: "25% Pool", members: 28, amount: "Rp 7.800.000" },
                { lvl: 3, name: "Level 3 (Sub-Mitra)", rate: "12.5% Pool", members: 34, amount: "Rp 3.450.000" },
                { lvl: 4, name: "Level 4 (Jaringan Afiliasi)", rate: "6.25% Pool", members: 16, amount: "Rp 1.150.000" },
                { lvl: 5, name: "Level 5 (Basis Anggota)", rate: "6.25% Pool", members: 8, amount: "Rp 850.000" },
              ].map((tier) => (
                <div
                  key={tier.lvl}
                  className="p-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-white border border-[#CBD5E1] text-[#0F172A] font-bold text-[11px] flex items-center justify-center">
                      L{tier.lvl}
                    </div>
                    <div>
                      <span className="font-semibold text-[#0F172A] block leading-tight">
                        {tier.name}
                      </span>
                      <span className="text-[10px] text-[#64748B]">
                        {tier.rate} • {tier.members} Member
                      </span>
                    </div>
                  </div>
                  <span className="font-bold text-[#0F172A] num-tabular">
                    {tier.amount}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/referral"
              className="w-full py-2 rounded-md bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-semibold text-center border border-[#E2E8F0] transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              Buka Silsilah Pohon Lengkap
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Links Card */}
          <div className="p-4 rounded-lg bg-white border border-[#E2E8F0] shadow-xs flex flex-col gap-2.5">
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-tight">
              Akses Cepat Kemitraan
            </h4>
            <div className="flex flex-col gap-1.5">
              <Link
                href="/upgrade"
                className="p-2.5 rounded-md bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F172A] transition-colors"
              >
                <span>Upgrade Lisensi Agency</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </Link>
              <Link
                href="/kyc"
                className="p-2.5 rounded-md bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F172A] transition-colors"
              >
                <span>Verifikasi e-KYC Dukcapil</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </Link>
              <Link
                href="/approvals"
                className="p-2.5 rounded-md bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F172A] transition-colors"
              >
                <span>Konsol Approval Four-Eyes</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Role-Specific Portfolio Section (Developer Projects OR Customer Saved Units) */}
      {isDeveloper ? (
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">Proyek &amp; Performa Kavling Milik ({devCompany})</h3>
              <p className="text-xs text-[#64748B]">Ringkasan real-time dari seluruh siteplan proyek yang Anda kelola</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-2.5 py-1 rounded bg-[#F8FAFC] text-[#005CE6] border border-[#005CE6]/20">
                {devTotals.available} Tersedia
              </span>
              <span className="px-2.5 py-1 rounded bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0]">
                {devTotals.reserved} Dipesan
              </span>
              <span className="px-2.5 py-1 rounded bg-[#0F172A] text-white">
                {devTotals.sold} Terjual
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ownedProperties.map((prop) => {
              const s = getSiteplanStats(prop.id);
              return (
                <div key={prop.id} className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-[#005CE6] uppercase">{prop.city || "Indonesia"} • {prop.certificateType}</span>
                    <h4 className="text-sm font-bold text-[#0F172A] mt-0.5">{prop.title}</h4>
                    <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">{prop.location}</p>
                    <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                      <div className="p-1.5 rounded bg-white border border-[#E2E8F0]">
                        <span className="text-xs font-extrabold text-[#005CE6] block">{s.available}</span>
                        <span className="text-[10px] text-[#64748B]">Tersedia</span>
                      </div>
                      <div className="p-1.5 rounded bg-white border border-[#E2E8F0]">
                        <span className="text-xs font-extrabold text-[#0F172A] block">{s.reserved}</span>
                        <span className="text-[10px] text-[#64748B]">Proses</span>
                      </div>
                      <div className="p-1.5 rounded bg-white border border-[#E2E8F0]">
                        <span className="text-xs font-extrabold text-[#64748B] block">{s.sold}</span>
                        <span className="text-[10px] text-[#64748B]">Terjual</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-[#E2E8F0]">
                    <Link href={`/listing/${prop.id}/siteplan`} className="flex-1 text-center py-1.5 rounded bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-slate-50">
                      Lihat Siteplan
                    </Link>
                    <Link href={`/listing/${prop.id}/siteplan/builder`} className="flex-1 text-center py-1.5 rounded bg-[#005CE6] text-xs font-semibold text-white hover:bg-[#0047B3]">
                      Edit di Studio
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#005CE6]" />
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">Proyek &amp; Kavling Tersimpan ({savedProperties.length} Proyek • {savedKavlings.length} Kavling)</h3>
                <p className="text-xs text-[#64748B]">Daftar hunian favorit yang sedang Anda pantau</p>
              </div>
            </div>
            <Link href="/catalog" className="text-xs font-bold text-[#005CE6] hover:underline">
              Jelajahi Katalog →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedProperties.map((prop) => {
              const s = getSiteplanStats(prop.id);
              return (
                <div key={prop.id} className="p-3.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#0F172A] block truncate">{prop.title}</span>
                    <span className="text-[11px] text-[#64748B] block truncate">{prop.location}</span>
                    <span className="text-[11px] font-bold text-[#005CE6] mt-1 block">{formatRupiah(prop.price)} • {s.available} Kavling Tersedia</span>
                  </div>
                  <Link href={`/listing/${prop.id}/siteplan`} className="shrink-0 px-3 py-1.5 rounded-md bg-white border border-[#005CE6]/30 text-[#005CE6] hover:bg-[#005CE6] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors">
                    <MapPin className="w-3 h-3" /> Siteplan
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
