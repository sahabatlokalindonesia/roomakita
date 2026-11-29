import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import {
  INITIAL_PROPERTIES,
  getSiteplanStats,
  getAllSiteplanStats,
} from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  ArrowRight,
  MapPin,
  Building2,
} from "lucide-react";

export default function LandingPage() {
  const platformStats = getAllSiteplanStats();
  const featuredProperties = INITIAL_PROPERTIES.slice(0, 6);
  const cities = Array.from(new Set(INITIAL_PROPERTIES.map((p) => p.city).filter(Boolean))) as string[];

  return (
    <div suppressHydrationWarning className="min-h-screen w-full max-w-full flex flex-col bg-[#F8FAFC] overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-white border-b border-[#E2E8F0] py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center gap-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-[#E2E8F0] bg-[#F0F6FF] text-[#005CE6] text-xs font-semibold">
            Platform Proptech &amp; Siteplan Digital Terintegrasi • Saloka Group
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight max-w-4xl leading-[1.15]">
            Pilih Kavling Langsung di{" "}
            <span className="text-[#005CE6]">Siteplan Digital</span> dengan Proses{" "}
            <span className="text-[#005CE6]">Escrow 8 Tahap</span>
          </h1>

          <p className="text-sm md:text-base text-[#64748B] max-w-2xl leading-relaxed">
            Marketplace perumahan modern dengan peta kavling interaktif, legalitas SHM/HGB terverifikasi, komitmen booking Rp 300.000 dengan hak tahan unit 6 bulan, dan pelacakan KPR real-time.
          </p>

          {/* Search & Discovery Bar */}
          <form
            action="/catalog"
            method="GET"
            className="w-full max-w-3xl bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-xs mt-1"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
              <input
                type="text"
                name="q"
                placeholder="Cari nama perumahan, lokasi, atau developer..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E2E8F0] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#005CE6]"
              />
            </div>
            <select
              name="city"
              aria-label="Pilih Kota"
              className="text-xs font-medium bg-white border border-[#E2E8F0] rounded-md px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
            >
              <option value="ALL">Semua Kota</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="px-5 py-2 rounded-md bg-[#005CE6] hover:bg-[#0047B3] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              Cari Proyek
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/listing/prop-slk-b3-12/siteplan"
              className="px-4 py-2 rounded-md bg-white border border-[#005CE6]/30 hover:bg-[#F0F6FF] text-[#005CE6] text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5" />
              Coba Siteplan Interaktif
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-md bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              Portal Member &amp; Developer
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Live Platform Metrics Bar (Computed directly from actual data) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] w-full max-w-4xl mt-3">
            <div>
              <span className="text-2xl md:text-3xl font-extrabold text-[#0F172A] block tracking-tight num-tabular">
                {platformStats.totalProjects} Proyek
              </span>
              <span className="text-xs text-[#64748B] mt-0.5 block">
                {platformStats.totalDevelopers} Developer Terdaftar
              </span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-extrabold text-[#005CE6] block tracking-tight num-tabular">
                {platformStats.available} / {platformStats.totalKavling}
              </span>
              <span className="text-xs text-[#64748B] mt-0.5 block">Kavling Tersedia di Siteplan</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-extrabold text-[#0F172A] block tracking-tight num-tabular">
                Rp 300.000
              </span>
              <span className="text-xs text-[#64748B] mt-0.5 block">Booking &amp; Hak Tahan 6 Bulan</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-extrabold text-[#005CE6] block tracking-tight">
                8 Tahap
              </span>
              <span className="text-xs text-[#64748B] mt-0.5 block">Pelacakan KPR &amp; Four-Eyes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Residential Projects */}
      <section className="w-full py-12 px-4 md:px-8 max-w-[1440px] mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#005CE6] uppercase tracking-tight block">
              Proyek Perumahan Unggulan
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-[#0F172A] mt-1 tracking-tight">
              Pilihan Cluster &amp; Kavling Siap Pilih di Siteplan
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Setiap proyek dilengkapi denah masterplan interaktif, status unit real-time, dan simulasi KPR DP minimal 5%.
            </p>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005CE6] hover:underline transition-colors"
          >
            Lihat Semua {INITIAL_PROPERTIES.length} Proyek →
          </Link>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProperties.map((prop) => {
            const stats = getSiteplanStats(prop.id);
            return (
              <div
                key={prop.id}
                className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden shadow-xs hover:border-[#005CE6]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-[#E2E8F0]">
                    <img
                      src={prop.imageUrl}
                      alt={prop.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#005CE6] text-white">
                        {prop.certificateType}
                      </span>
                      {prop.isVerified && (
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#0F172A] text-white flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Terverifikasi
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-2.5 right-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/95 text-[#0F172A] border border-[#E2E8F0]">
                        {stats.available} dari {stats.total} Kavling Tersedia
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#64748B] font-semibold uppercase tracking-tight truncate">
                        {prop.developer}
                      </span>
                      {prop.city && (
                        <span className="text-[10px] font-bold text-[#005CE6] bg-[#F0F6FF] px-1.5 py-0.5 rounded shrink-0">
                          {prop.city}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A] line-clamp-1">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-1">
                      {prop.location}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-[#64748B] mt-2 pt-2 border-t border-[#E2E8F0]">
                      <span>{prop.bedrooms} KT</span>
                      <span>•</span>
                      <span>{prop.bathrooms} KM</span>
                      <span>•</span>
                      <span>LT {prop.landArea}m² / LB {prop.buildingArea}m²</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-[#64748B] block uppercase font-medium">
                        Mulai Dari
                      </span>
                      <span className="text-base font-extrabold text-[#005CE6] num-tabular">
                        {formatRupiah(prop.price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/listing/${prop.id}/siteplan`}
                        className="px-2.5 py-1.5 rounded-md bg-[#F0F6FF] hover:bg-[#005CE6] text-[#005CE6] hover:text-white text-xs font-semibold border border-[#005CE6]/20 transition-colors"
                      >
                        Siteplan
                      </Link>
                      <Link
                        href={`/listing/${prop.id}`}
                        className="px-2.5 py-1.5 rounded-md bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-semibold border border-[#E2E8F0] transition-colors"
                      >
                        Detail →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How the Platform Works + Trust Pillars */}
      <section className="w-full bg-white border-y border-[#E2E8F0] py-12 px-4 md:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#005CE6] uppercase tracking-tight">
              Cara Kerja &amp; Jaminan Keamanan
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-[#0F172A] mt-1 tracking-tight">
              Alur Pembelian Rumah Transparan dari Siteplan hingga Serah Kunci
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="p-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-md bg-[#F0F6FF] border border-[#005CE6]/20 text-[#005CE6] flex items-center justify-center font-bold text-xs">
                <Building2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">1. Pilih Kavling di Siteplan</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Cek ketersediaan blok, luas tanah, orientasi, dan status unit langsung di denah masterplan proyek.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-md bg-[#F0F6FF] border border-[#005CE6]/20 text-[#005CE6] flex items-center justify-center font-bold text-xs">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">2. Booking &amp; Tahan 6 Bulan</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Komitmen Rp 300.000 mengunci unit selama 180 hari dengan perlindungan rekening penampung escrow.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-md bg-[#F0F6FF] border border-[#005CE6]/20 text-[#005CE6] flex items-center justify-center font-bold text-xs">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">3. Pelacakan KPR 8 Tahap</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Pantau progres berkas KPR, SLIK OJK, SP3K Bank, Akad Kredit, hingga BAST secara real-time.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-md bg-[#F0F6FF] border border-[#005CE6]/20 text-[#005CE6] flex items-center justify-center font-bold text-xs">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">4. Four-Eyes &amp; Komisi 5-Level</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Validasi dual-signoff Maker/Checker menjamin pencairan dana serta pembagian komisi PPh 21 otomatis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
