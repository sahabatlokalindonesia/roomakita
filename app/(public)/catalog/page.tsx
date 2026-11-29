"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { INITIAL_PROPERTIES, SITEPLAN_DATA, getSiteplanStats } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import {
  Search,
  ShieldCheck,
  Check,
  ArrowRight,
  MapPin,
} from "lucide-react";

export default function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCert, setSelectedCert] = useState<string>("ALL");
  const [selectedCity, setSelectedCity] = useState<string>("ALL");
  const [selectedDeveloper, setSelectedDeveloper] = useState<string>("ALL");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q");
      const city = params.get("city");
      if (q) setSearchTerm(q);
      if (city) setSelectedCity(city);
    }
  }, []);

  const developers = Array.from(new Set(INITIAL_PROPERTIES.map((p) => p.developer)));
  const cities = Array.from(new Set(INITIAL_PROPERTIES.map((p) => p.city).filter(Boolean))) as string[];

  const filteredProperties = INITIAL_PROPERTIES.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.developer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCert = selectedCert === "ALL" || p.certificateType === selectedCert;
    const matchesCity = selectedCity === "ALL" || p.city === selectedCity;
    const matchesDev = selectedDeveloper === "ALL" || p.developer === selectedDeveloper;
    return matchesSearch && matchesCert && matchesCity && matchesDev;
  });

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F8FAFC] overflow-x-hidden">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 md:px-6 py-8 flex flex-col gap-6 flex-1">
        {/* Page Header */}
        <div className="flex flex-col gap-1 pb-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <Link href="/" className="hover:text-[#0F172A] transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-semibold">Katalog Unit Rumah</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] tracking-tight">
            Katalog Properti & Unit Terverifikasi
          </h1>
          <p className="text-xs text-[#64748B]">
            Jelajahi perumahan siap huni dengan jaminan sertifikat SHM/HGB tervalidasi dan skema KPR mudah.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Cari perumahan, developer, lokasi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0099E5] text-[#0F172A] placeholder:text-[#94A3B8]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            {/* Cert filter */}
            <div className="flex items-center gap-1 bg-[#F8FAFC] p-1 rounded-md border border-[#E2E8F0] text-xs">
              <span className="text-[11px] font-semibold text-[#64748B] px-2">Sertifikat:</span>
              {["ALL", "SHM", "HGB"].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCert(c)}
                  type="button"
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCert === c
                      ? "bg-[#0099E5] text-white"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  {c === "ALL" ? "Semua" : c}
                </button>
              ))}
            </div>

            {/* City Filter */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              aria-label="Filter Kota"
              className="text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
            >
              <option value="ALL">Semua Kota</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {/* Developer Filter */}
            <select
              value={selectedDeveloper}
              onChange={(e) => setSelectedDeveloper(e.target.value)}
              aria-label="Filter Developer"
              className="text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
            >
              <option value="ALL">Semua Developer</option>
              {developers.map((dev) => (
                <option key={dev} value={dev}>{dev}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#64748B]">
          <span>Menampilkan <strong>{filteredProperties.length}</strong> unit properti aktif</span>
          <span className="text-[11px] text-[#10B981] font-semibold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            Booking Fee Rp 300.000 Berlaku untuk Seluruh Unit
          </span>
        </div>

        {/* Grid of properties */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden shadow-xs hover:border-[#0099E5]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full bg-[#E2E8F0]">
                  <img
                    src={prop.imageUrl}
                    alt={prop.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#0099E5] text-white">
                      {prop.certificateType}
                    </span>
                    {prop.isVerified && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-700 text-white flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Terverifikasi
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-1.5">
                  <span className="text-[11px] text-[#64748B] font-semibold uppercase tracking-tight">
                    {prop.developer}
                  </span>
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

                  {/* Sikumbang Unit Status Badges */}
                  {(() => {
                    const kList = SITEPLAN_DATA[prop.id] ?? [];
                    const subCount = kList.filter((k) => k.kategori === "subsidi").length;
                    const komCount = kList.filter((k) => k.kategori === "komersil").length;
                    return (
                      <div className="flex flex-wrap items-center gap-1.5 mt-2">
                        {subCount > 0 && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded border border-amber-300">
                            {subCount} Unit subsidi
                          </span>
                        )}
                        {komCount > 0 && (
                          <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-300">
                            {komCount} Unit komersil
                          </span>
                        )}
                      </div>
                    );
                  })()}

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1 mt-1">
                    {prop.features.slice(0, 2).map((f) => (
                      <span
                        key={f}
                        className="text-[10px] font-medium bg-[#F1F5F9] text-[#64748B] px-2 py-0.5 rounded border border-[#E2E8F0]"
                      >
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#64748B] block uppercase font-medium">
                      Harga Properti
                    </span>
                    <span className="text-base font-extrabold text-[#0099E5] num-tabular tracking-tight">
                      {formatRupiah(prop.price)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/listing/${prop.id}/siteplan`}
                      className="px-2.5 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#005CE6] text-[#005CE6] hover:text-white text-xs font-semibold border border-[#005CE6]/20 transition-colors flex items-center gap-1"
                    >
                      <MapPin className="w-3 h-3" />
                      Siteplan
                    </Link>
                    <Link
                      href={`/listing/${prop.id}`}
                      className="px-3 py-1.5 rounded-md bg-[#005CE6] hover:bg-[#0047B3] text-white text-xs font-semibold transition-colors flex items-center gap-1 shadow-xs"
                    >
                      Detail
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-10 text-center flex flex-col items-center gap-2">
            <span className="text-sm font-bold text-[#0F172A]">Tidak ada proyek yang cocok dengan filter</span>
            <p className="text-xs text-[#64748B]">Coba ubah kata kunci pencarian atau reset filter kota &amp; developer.</p>
            <button
              type="button"
              onClick={() => { setSearchTerm(""); setSelectedCert("ALL"); setSelectedCity("ALL"); setSelectedDeveloper("ALL"); }}
              className="mt-2 px-4 py-1.5 rounded-md bg-[#005CE6] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
