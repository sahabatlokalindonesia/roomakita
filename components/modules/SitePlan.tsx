"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Home,
  Bed,
  Bath,
  Maximize,
  Edit2,
  Trash2,
  Plus,
  Compass,
  LayoutGrid,
} from "lucide-react";
import { DemoKavling, KavlingStatus, KavlingKategori } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SitePlanCadastralMap } from "./SitePlanCadastralMap";
import { loadSketchData, convertLotToDemoKavling } from "@/lib/siteplan-builder";

const STATUS_CONFIG: Record<KavlingStatus, { label: string; bg: string; text: string }> = {
  kavling:     { label: "Kavling",     bg: "bg-slate-400",   text: "text-white" },
  pembangunan: { label: "Pembangunan", bg: "bg-neutral-800", text: "text-white" },
  ready_stock: { label: "Ready Stok",  bg: "bg-green-600",   text: "text-white" },
  proses_bank: { label: "Proses Bank", bg: "bg-blue-500",    text: "text-white" },
  dipesan:     { label: "Dipesan",     bg: "bg-purple-600",  text: "text-white" },
  terjual:     { label: "Terjual",     bg: "bg-red-500",     text: "text-white" },
};

const KATEGORI_LABEL: Record<KavlingKategori, string> = {
  komersil: "KOMERSIL",
  subsidi:  "SUBSIDI",
};

function SummaryPanel({ label, kavlings, kategori }: {
  label: string;
  kavlings: DemoKavling[];
  kategori: KavlingKategori;
}) {
  const k = kavlings.filter((x) => x.kategori === kategori);
  const isSubsidi = kategori === "subsidi";

  const rows: [string, number, string][] = [
    ["kavling",     k.filter((x) => x.status === "kavling").length,     "bg-slate-400"],
    ["pembangunan", k.filter((x) => x.status === "pembangunan").length, "bg-neutral-800"],
    ["ready_stock", k.filter((x) => x.status === "ready_stock").length, "bg-green-600"],
    ["proses_bank", k.filter((x) => x.status === "proses_bank").length, "bg-blue-500"],
    ...(!isSubsidi ? [["dipesan", k.filter((x) => x.status === "dipesan").length, "bg-purple-600"] as [string, number, string]] : []),
    ["terjual",     k.filter((x) => x.status === "terjual").length,     "bg-red-500"],
  ];

  const statusLabels: Record<string, string> = {
    kavling: "Kavling", pembangunan: "Pembangunan", ready_stock: "Ready Stok",
    proses_bank: "Proses Bank", dipesan: "Dipesan", terjual: "Terjual",
  };

  return (
    <div className={`rounded-lg border p-3 flex flex-col gap-1.5 ${isSubsidi ? "border-yellow-300 bg-yellow-50" : "border-[#E2E8F0] bg-[#F8FAFC]"}`}>
      <p className={`text-[10px] font-extrabold tracking-widest mb-0.5 ${isSubsidi ? "text-yellow-700" : "text-[#64748B]"}`}>{label}</p>
      <div className={`text-xs font-bold px-2 py-1 rounded text-white text-center ${isSubsidi ? "bg-yellow-400" : "bg-slate-500"}`}>
        {k.length} Kavling
      </div>
      {rows.map(([key, count, bg]) => (
        <div key={key} className={`text-xs font-semibold px-2 py-1 rounded text-white ${bg}`}>
          {count} {statusLabels[key]}
        </div>
      ))}
    </div>
  );
}

interface Props {
  kavlings: DemoKavling[];
  propertyId: string;
}

export function SitePlan({ kavlings: initialKavlings, propertyId }: Props) {
  const [kavlings, setKavlings] = useState<DemoKavling[]>(initialKavlings);
  const [selected, setSelected] = useState<DemoKavling | null>(null);
  const [activeBlok, setActiveBlok] = useState("Semua");
  const [activeKategori, setActiveKategori] = useState<"Semua" | KavlingKategori>("Semua");
  const [activeStatus, setActiveStatus] = useState<string>("Semua");
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [minArea, setMinArea] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"denah" | "grid">("denah");

  // Load custom sketch if saved by developer in studio
  useEffect(() => {
    const sketch = loadSketchData(propertyId);
    if (sketch && sketch.lots.length > 0) {
      setKavlings(sketch.lots.map(convertLotToDemoKavling));
    }
  }, [propertyId]);

  const hasKomersil = kavlings.some((k) => k.kategori === "komersil");
  const hasSubsidi  = kavlings.some((k) => k.kategori === "subsidi");

  const bloks = useMemo(
    () => ["Semua", ...Array.from(new Set(kavlings.map((k) => k.blok)))],
    [kavlings]
  );

  const filtered = useMemo(() => kavlings.filter((k) => {
    const blokOk = activeBlok === "Semua" || k.blok === activeBlok;
    const katOk  = activeKategori === "Semua" || k.kategori === activeKategori;
    const statusOk =
      activeStatus === "Semua" ||
      (activeStatus === "available" && (k.status === "kavling" || k.status === "ready_stock" || k.status === "pembangunan")) ||
      (activeStatus === "reserved" && (k.status === "proses_bank" || k.status === "dipesan")) ||
      (activeStatus === "sold" && k.status === "terjual");
    const priceOk = !maxPrice || k.harga <= maxPrice;
    const areaOk = !minArea || k.luasLahan >= minArea;
    return blokOk && katOk && statusOk && priceOk && areaOk;
  }), [kavlings, activeBlok, activeKategori, activeStatus, maxPrice, minArea]);

  const grouped = useMemo(() => {
    const map: Record<string, DemoKavling[]> = {};
    for (const k of filtered) {
      if (!map[k.blok]) map[k.blok] = [];
      map[k.blok].push(k);
    }
    return map;
  }, [filtered]);

  // CRUD handlers
  const handleUpdateStatus = (id: string, newStatus: KavlingStatus) => {
    setKavlings((prev) =>
      prev.map((k) => (k.id === id ? { ...k, status: newStatus } : k))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleDeleteUnit = (id: string) => {
    if (confirm(`Yakin ingin menghapus unit kavling ${id}?`)) {
      setKavlings((prev) => prev.filter((k) => k.id !== id));
      setSelected(null);
    }
  };

  const handleAddUnit = (blok: string) => {
    const nextNomor = Math.max(0, ...kavlings.filter((k) => k.blok === blok).map((k) => k.nomor)) + 1;
    const newLot: DemoKavling = {
      id: `RBG${blok}${nextNomor}`,
      blok,
      nomor: nextNomor,
      kategori: blok === "C" ? "komersil" : "subsidi",
      tipeUnit: "BARU",
      luasBangunan: 36,
      luasLahan: 72,
      kamarTidur: 2,
      kamarMandi: 1,
      harga: 166_000_000,
      status: "kavling",
      spesifikasi: {
        atap: "Genteng Beton",
        dinding: "Bata Ringan",
        lantai: "Keramik 40x40",
        pondasi: "Batu Kumbung",
      },
    };
    setKavlings((prev) => [...prev, newLot]);
    setSelected(newLot);
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-xs flex flex-col gap-4 p-5">
      {/* Top Header & Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E2E8F0] gap-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#0099E5]" />
          <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Siteplan Denah Perumahan</h3>
          <span className="text-[11px] text-[#64748B]">({kavlings.length} unit terdaftar)</span>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("denah")}
            className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
              viewMode === "denah"
                ? "bg-[#0099E5] text-white border-[#0099E5]"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#0099E5]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Denah 2D Cadastral
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#0099E5] text-white border-[#0099E5]"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#0099E5]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Grid Lot
          </button>
          <Link
            href={`/listing/${propertyId}/siteplan/builder`}
            className="px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer shadow-xs"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Studio Sketcher
          </Link>
        </div>
      </div>

      {/* Komersil / Subsidi summary */}
      <div className="grid grid-cols-2 gap-3">
        {hasKomersil && <SummaryPanel label="KOMERSIL" kavlings={kavlings} kategori="komersil" />}
        {hasSubsidi  && <SummaryPanel label="SUBSIDI"  kavlings={kavlings} kategori="subsidi" />}
      </div>

      {/* Filter bar */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#64748B] font-semibold">Tipe:</span>
          {(["Semua", "komersil", "subsidi"] as const).filter((k) =>
            k === "Semua" || (k === "komersil" && hasKomersil) || (k === "subsidi" && hasSubsidi)
          ).map((k) => (
            <button key={k} type="button" onClick={() => setActiveKategori(k)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                activeKategori === k ? "bg-[#0F172A] text-white border-[#0F172A]" : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#0F172A]"
              }`}>
              {k === "Semua" ? "Semua" : KATEGORI_LABEL[k]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#64748B] font-semibold">Blok:</span>
          {bloks.map((b) => (
            <button key={b} type="button" onClick={() => setActiveBlok(b)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                activeBlok === b ? "bg-[#0099E5] text-white border-[#0099E5]" : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#0099E5]"
              }`}>
              {b === "Semua" ? "Semua" : `Blok ${b}`}
            </button>
          ))}
          {/* Quick add unit button */}
          <button
            type="button"
            onClick={() => handleAddUnit(activeBlok === "Semua" ? "A" : activeBlok)}
            className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            Tambah Unit
          </button>
        </div>

        {/* Status, Price & Land Area Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
          <span className="text-[11px] text-[#64748B] font-semibold">Status:</span>
          {[
            { id: "Semua", label: "Semua" },
            { id: "available", label: "Tersedia / Ready" },
            { id: "reserved", label: "Dipesan / Proses" },
            { id: "sold", label: "Terjual" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStatus(s.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                activeStatus === s.id
                  ? "bg-[#005CE6] text-white border-[#005CE6]"
                  : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#005CE6]"
              }`}
            >
              {s.label}
            </button>
          ))}

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Filter Maksimal Harga"
            className="ml-auto text-[11px] font-semibold bg-white border border-[#E2E8F0] rounded px-2.5 py-1 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
          >
            <option value={0}>Semua Harga</option>
            <option value={250000000}>Maks Rp 250 Jt</option>
            <option value={550000000}>Maks Rp 550 Jt</option>
            <option value={850000000}>Maks Rp 850 Jt</option>
          </select>

          <select
            value={minArea}
            onChange={(e) => setMinArea(Number(e.target.value))}
            aria-label="Filter Luas Tanah Minimum"
            className="text-[11px] font-semibold bg-white border border-[#E2E8F0] rounded px-2.5 py-1 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
          >
            <option value={0}>Semua Luas Tanah</option>
            <option value={72}>LT ≥ 72 m²</option>
            <option value={90}>LT ≥ 90 m²</option>
            <option value={120}>LT ≥ 120 m²</option>
          </select>
        </div>
      </div>

      {/* Main View: Cadastral 2D Denah Map OR Grid View */}
      {viewMode === "denah" ? (
        <SitePlanCadastralMap
          kavlings={kavlings}
          selectedId={selected?.id}
          onSelect={(k) => setSelected(k)}
          filterKategori={activeKategori}
          filterBlok={activeBlok}
          filterStatus={activeStatus}
          maxPrice={maxPrice}
          minLandArea={minArea}
          propertyId={propertyId}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {Object.entries(grouped).map(([blok, units]) => (
            <div key={blok}>
              <div className="flex items-center gap-2 mb-2">
                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wide">Blok {blok}</p>
                {units[0] && (
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                    units[0].kategori === "subsidi" ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-600"
                  }`}>{KATEGORI_LABEL[units[0].kategori]}</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {units.map((k) => {
                  const cfg = STATUS_CONFIG[k.status];
                  const isSub = k.kategori === "subsidi";
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setSelected(k)}
                      title={`Blok ${k.blok} No.${k.nomor} — ${isSub ? "Subsidi" : "Komersil"} — ${cfg.label}`}
                      className={`w-12 h-12 rounded-md ${cfg.bg} ${cfg.text} text-[10px] font-bold flex flex-col items-center justify-between p-1 cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-xs border border-black/15 select-none`}
                    >
                      <span className="text-[11px] font-extrabold leading-tight">{k.nomor}</span>
                      <span className={`text-[7px] px-1 py-0.5 rounded-xs font-black uppercase tracking-tight leading-none ${
                        isSub ? "bg-amber-300 text-slate-900" : "bg-white/30 text-white"
                      }`}>
                        {isSub ? "SUB" : "KOM"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-[#E2E8F0]">
        {(Object.entries(STATUS_CONFIG) as [KavlingStatus, typeof STATUS_CONFIG[KavlingStatus]][]).map(([, cfg]) => (
          <div key={cfg.label} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${cfg.bg}`} />
            <span className="text-[11px] text-[#64748B]">{cfg.label}</span>
          </div>
        ))}
      </div>

      {/* Detail Sheet */}
      <Sheet open={!!selected} onOpenChange={(open: boolean) => !open && setSelected(null)}>
        <SheetContent side="right" className="w-80 max-w-80 p-0 gap-0 overflow-y-auto">
          <div className="p-4 border-b border-[#E2E8F0] sticky top-0 bg-white z-10">
            <SheetTitle className="text-xs font-bold text-[#0F172A] mb-1.5">
              ID RUMAH: <span className="text-[#0099E5]">{selected?.id}</span>
            </SheetTitle>
            {selected && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded text-white ${STATUS_CONFIG[selected.status].bg}`}>
                  {STATUS_CONFIG[selected.status].label}
                </span>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                  selected.kategori === "subsidi" ? "bg-yellow-100 text-yellow-800" : "bg-slate-100 text-slate-700"
                }`}>
                  {selected.kategori === "subsidi" ? "Trilogi MBR" : "Komersil"}
                </span>
              </div>
            )}
          </div>

          {selected && (
            <div className="p-4 flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">Blok {selected.blok}, Nomor {selected.nomor}</p>
                <p className="text-[11px] text-[#64748B]">Status Unit: {STATUS_CONFIG[selected.status].label}</p>
              </div>

              {/* Status Update & Delete Tool */}
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-md flex flex-col gap-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#0F172A]">
                  <span className="flex items-center gap-1">
                    <Edit2 className="w-3 h-3 text-[#0099E5]" /> Ubah Status Unit:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteUnit(selected.id)}
                    className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 text-[10px] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus
                  </button>
                </div>
                <select
                  value={selected.status}
                  onChange={(e) => handleUpdateStatus(selected.id, e.target.value as KavlingStatus)}
                  className="text-xs bg-white border border-[#E2E8F0] rounded px-2 py-1 text-[#0F172A] font-semibold focus:outline-none focus:border-[#0099E5]"
                >
                  <option value="kavling">Kavling Kosong</option>
                  <option value="ready_stock">Ready Stok</option>
                  <option value="proses_bank">Proses Bank</option>
                  <option value="dipesan">Dipesan</option>
                  <option value="terjual">Terjual</option>
                  <option value="pembangunan">Pembangunan</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { Icon: Home,     label: "Tipe Unit",     value: selected.tipeUnit },
                  { Icon: Maximize, label: "Luas Bangunan", value: `${selected.luasBangunan} m²` },
                  { Icon: Maximize, label: "Luas Lahan",    value: `${selected.luasLahan} m²` },
                  { Icon: Bed,      label: "Kamar Tidur",   value: `${selected.kamarTidur} kamar` },
                  { Icon: Bath,     label: "Kamar Mandi",   value: `${selected.kamarMandi} kamar` },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="bg-[#F8FAFC] rounded-md p-2.5 border border-[#E2E8F0]">
                    <Icon className="w-3 h-3 text-[#0099E5] mb-1" />
                    <p className="text-[10px] text-[#64748B]">{label}</p>
                    <p className="text-xs font-bold text-[#0F172A]">{value}</p>
                  </div>
                ))}
                <div className="bg-[#EFF6FF] rounded-md p-2.5 border border-blue-200 col-span-2">
                  <p className="text-[10px] text-[#64748B] uppercase font-semibold">Harga</p>
                  <p className="text-sm font-extrabold text-[#0099E5] num-tabular">{formatRupiah(selected.harga)}</p>
                </div>
              </div>

              {selected.spesifikasi && (
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-bold text-[#0F172A]">Spesifikasi Teknis</p>
                  {Object.entries(selected.spesifikasi).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-xs border-b border-[#F1F5F9] pb-1.5 last:border-0">
                      <span className="text-[#64748B] capitalize">{k}</span>
                      <span className="font-semibold text-[#0F172A] uppercase">{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {selected.status === "kavling" || selected.status === "ready_stock" ? (
                <Link
                  href={`/booking/${propertyId}?kavling=${selected.id}`}
                  className="w-full py-2.5 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  Booking Unit Ini ({selected.id}) <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <div className="w-full py-2.5 rounded-md bg-[#F1F5F9] text-[#94A3B8] text-xs font-semibold text-center">
                  Unit Tidak Tersedia ({STATUS_CONFIG[selected.status].label})
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
