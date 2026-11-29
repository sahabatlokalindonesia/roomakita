import { KavlingStatus, KavlingKategori, DemoKavling } from "./data";

export interface PlottedLot {
  id: string;
  blok: string;
  nomor: number | string;
  x: number; // in SVG coordinate units (0 to 960)
  y: number; // in SVG coordinate units (0 to 800)
  width: number;
  height: number;
  rotation: number;
  points?: { x: number; y: number }[]; // optional polygon/irregular/slanted corner vertices
  kategori: KavlingKategori;
  status: KavlingStatus;
  tipeUnit: string;
  harga: number;
  luasBangunan: number;
  luasLahan: number;
  kamarTidur: number;
  kamarMandi: number;
}

export interface RoadLabel {
  id: string;
  text: string;
  x: number;
  y: number;
  rotation: number;
}

export interface DrawnShape {
  id: string;
  type: "line_solid" | "line_dashed" | "arrow" | "rect" | "pencil" | "text" | "polyline";
  x1: number;
  y1: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
  points?: { x: number; y: number }[]; // for editable polyline or multi-point lines
  pathData?: string; // for freehand pencil path (M... L...)
  text?: string;
  color: string;
  strokeWidth: number;
  fill?: string;
}

export interface SitePlanSketchData {
  backgroundImage?: string;
  backgroundOpacity: number;
  lots: PlottedLot[];
  roads: RoadLabel[];
  shapes?: DrawnShape[];
  lines?: any[];
  updatedAt: string;
}

export const STORAGE_PREFIX = "developer_siteplan_";

export function loadSketchData(propertyId: string): SitePlanSketchData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${propertyId}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export function saveSketchData(propertyId: string, data: SitePlanSketchData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${propertyId}`, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("siteplan-updated", { detail: { propertyId, data } }));
  } catch {
    // ignore
  }
}

export function convertLotToDemoKavling(plot: PlottedLot): DemoKavling {
  return {
    id: `RBG${plot.blok}${plot.nomor}`,
    blok: plot.blok,
    nomor: Number(plot.nomor) || 1,
    kategori: plot.kategori,
    tipeUnit: plot.tipeUnit || `Tipe ${plot.luasBangunan}/${plot.luasLahan}`,
    luasBangunan: Number(plot.luasBangunan) || 36,
    luasLahan: Number(plot.luasLahan) || 60,
    kamarTidur: Number(plot.kamarTidur) || 2,
    kamarMandi: Number(plot.kamarMandi) || 1,
    harga: Number(plot.harga) || 166000000,
    status: plot.status,
    spesifikasi: {
      atap: "Genteng Beton & Rangka Baja Ringan",
      dinding: plot.kategori === "subsidi" ? "Bata Ringan Plester Aci" : "Bata Merah / Hebel Premium",
      lantai: "Keramik 40x40",
      pondasi: "Batu Gunung / Batu Kali",
    },
  };
}
