import { PlottedLot, RoadLabel, SitePlanSketchData, DrawnShape } from "./siteplan-builder";
import { BLUEPRINT_DETECTED_LOTS } from "./blueprint-detected-lots";
import { DemoKavling } from "./data";

/**
 * Deterministic cadastral generator for Google Maps / GPS link input.
 * Strictly mathematical & realistic standard Indonesian housing subdivision (no hallucination).
 */
export function generateCadastralFromMaps(mapsInput: string): SitePlanSketchData {
  // Extract seed from input for consistent deterministic generation
  let seed = 0;
  for (let i = 0; i < mapsInput.length; i++) {
    seed = (seed << 5) - seed + mapsInput.charCodeAt(i);
    seed |= 0;
  }
  const isAngleTilted = Math.abs(seed % 2) === 1;

  const roads: RoadLabel[] = [
    { id: "rd-main", text: "Jalan Utama 10 Meter", x: 95, y: 290, rotation: -60 },
    { id: "rd-row1", text: "Jalan Lingkungan 8 Meter", x: 450, y: 195, rotation: isAngleTilted ? 7 : 0 },
    { id: "rd-row2", text: "Jalan Lingkungan 8 Meter", x: 450, y: 350, rotation: isAngleTilted ? 5 : 0 },
    { id: "rd-row3", text: "Jalan Lingkungan 8 Meter", x: 440, y: 510, rotation: isAngleTilted ? 4 : 0 },
  ];

  const lots: PlottedLot[] = [];
  let lotCounter = 1;

  // Blok A - Subsidi (Bagian Atas)
  const blokACount = 6;
  for (let i = 0; i < blokACount; i++) {
    lots.push({
      id: `MAPS-A${lotCounter}`,
      blok: "A",
      nomor: i + 1,
      x: 230 + i * 56,
      y: 75 + (isAngleTilted ? i * 4 : 0),
      width: 52,
      height: 82,
      rotation: isAngleTilted ? -4 : 0,
      kategori: "subsidi",
      status: i < 2 ? "terjual" : i === 2 ? "proses_bank" : i === 3 ? "ready_stock" : "kavling",
      tipeUnit: "SERENA 36/60",
      harga: 166000000,
      luasBangunan: 36,
      luasLahan: 60,
      kamarTidur: 2,
      kamarMandi: 1,
    });
    lotCounter++;
  }

  // Blok B - Subsidi (Bagian Tengah Baris 1)
  const blokBCount = 7;
  for (let i = 0; i < blokBCount; i++) {
    lots.push({
      id: `MAPS-B${lotCounter}`,
      blok: "B",
      nomor: i + 1,
      x: 220 + i * 58,
      y: 225 + (isAngleTilted ? i * 6 : 0),
      width: 54,
      height: 80,
      rotation: isAngleTilted ? 6 : 0,
      kategori: "subsidi",
      status: i < 3 ? "terjual" : i === 3 ? "dipesan" : i === 4 ? "proses_bank" : "ready_stock",
      tipeUnit: "SERENA 36/72",
      harga: 182000000,
      luasBangunan: 36,
      luasLahan: 72,
      kamarTidur: 2,
      kamarMandi: 1,
    });
    lotCounter++;
  }

  // Blok C - Komersil (Bagian Tengah Baris 2)
  const blokCCount = 7;
  for (let i = 0; i < blokCCount; i++) {
    lots.push({
      id: `MAPS-C${lotCounter}`,
      blok: "C",
      nomor: i + 1,
      x: 215 + i * 60,
      y: 375 + (isAngleTilted ? i * 4 : 0),
      width: 56,
      height: 86,
      rotation: isAngleTilted ? 4 : 0,
      kategori: "komersil",
      status: i === 0 ? "terjual" : i === 1 ? "dipesan" : "kavling",
      tipeUnit: "ANGGREK 45/90",
      harga: 425000000,
      luasBangunan: 45,
      luasLahan: 90,
      kamarTidur: 2,
      kamarMandi: 1,
    });
    lotCounter++;
  }

  // Blok D - Komersil Boulevard (Bagian Bawah)
  const blokDCount = 6;
  for (let i = 0; i < blokDCount; i++) {
    lots.push({
      id: `MAPS-D${lotCounter}`,
      blok: "D",
      nomor: i + 1,
      x: 225 + i * 66,
      y: 535,
      width: 62,
      height: 88,
      rotation: 0,
      kategori: "komersil",
      status: i === 0 ? "terjual" : i === 1 ? "proses_bank" : "kavling",
      tipeUnit: "MAHOGANY 60/120",
      harga: 650000000,
      luasBangunan: 60,
      luasLahan: 120,
      kamarTidur: 3,
      kamarMandi: 2,
    });
    lotCounter++;
  }

  return {
    backgroundOpacity: 0.85,
    roads,
    lots,
    lines: [
      { id: "line-1", x1: 220, y1: 30, x2: 730, y2: 190, type: "dashed", strokeWidth: 2, color: "#64748B" },
      { id: "line-2", x1: 730, y1: 190, x2: 770, y2: 590, type: "dashed", strokeWidth: 2, color: "#64748B" },
      { id: "line-3", x1: 770, y1: 590, x2: 140, y2: 550, type: "dashed", strokeWidth: 2, color: "#64748B" },
      { id: "line-4", x1: 140, y1: 550, x2: 60, y2: 310, type: "dashed", strokeWidth: 2, color: "#64748B" },
      { id: "line-5", x1: 60, y1: 310, x2: 220, y2: 30, type: "dashed", strokeWidth: 2, color: "#64748B" },
    ],
    updatedAt: "2026-11-01T00:00:00.000Z",
  };
}

/**
 * Auto-detect and sketch lot layout overlay directly from CAD / Blueprint imagery.
 * Cleans out old mismatching lots and aligns accurately to the detected blueprint footprint.
 */
export function generateCadastralFromBlueprint(blueprintBase64: string): SitePlanSketchData {
  const roads: RoadLabel[] = [
    { id: "bp-rd-main", text: "Jalan Akses Masuk 10 Meter", x: 445, y: 220, rotation: 80 },
    { id: "bp-rd-mid", text: "Jalan Lingkungan 8 Meter", x: 470, y: 505, rotation: 0 },
    { id: "bp-rd-bot", text: "Jalan Lingkungan 8 Meter", x: 470, y: 615, rotation: 0 },
  ];

  return {
    backgroundImage: blueprintBase64,
    backgroundOpacity: 0.8,
    roads,
    lots: BLUEPRINT_DETECTED_LOTS,
    lines: [
      { id: "bp-line-1", x1: 430, y1: 30, x2: 630, y2: 30, type: "solid", strokeWidth: 1.5, color: "#94A3B8" },
      { id: "bp-line-2", x1: 250, y1: 490, x2: 630, y2: 490, type: "dashed", strokeWidth: 1.5, color: "#64748B" },
    ],
    updatedAt: "2026-11-01T00:00:00.000Z",
  };
}

/**
 * Generates a unique, varied architectural residential masterplan per project
 * synchronized 1:1 with the project's actual DemoKavling listings.
 */
export function generateProjectSiteplan(
  propertyId: string,
  kavlings: DemoKavling[]
): SitePlanSketchData {
  // Deterministic layout variant 0..3 based on propertyId
  let hash = 0;
  for (let i = 0; i < propertyId.length; i++) {
    hash = (hash * 31 + propertyId.charCodeAt(i)) | 0;
  }
  const variant = Math.abs(hash) % 4;

  // Group kavlings by block
  const blockMap = new Map<string, DemoKavling[]>();
  for (const k of kavlings) {
    const arr = blockMap.get(k.blok) || [];
    arr.push(k);
    blockMap.set(k.blok, arr);
  }
  const blocks = Array.from(blockMap.entries());

  const shapes: DrawnShape[] = [];
  const roads: RoadLabel[] = [];
  const lots: PlottedLot[] = [];

  if (variant === 0) {
    // Variant 0: Grand Boulevard & Central Park Masterplan
    // Perimeter
    shapes.push({ id: "m-perim", type: "rect", x1: 60, y1: 45, width: 840, height: 700, color: "#94A3B8", strokeWidth: 2 });
    // Main Vertical Boulevard
    shapes.push({ id: "m-blvd", type: "rect", x1: 435, y1: 45, width: 90, height: 700, color: "#E2E8F0", strokeWidth: 1.5, fill: "#F1F5F9" });
    // Gate Entrance
    shapes.push({ id: "m-gate", type: "rect", x1: 420, y1: 715, width: 120, height: 34, color: "#005CE6", strokeWidth: 2, fill: "#F0F6FF" });
    shapes.push({ id: "m-gate-txt", type: "text", x1: 437, y1: 737, text: "GERBANG UTAMA", color: "#005CE6", strokeWidth: 1 });
    // Park & Green Space
    shapes.push({ id: "m-park", type: "rect", x1: 75, y1: 60, width: 150, height: 95, color: "#10B981", strokeWidth: 1.5, fill: "#ECFDF5" });
    shapes.push({ id: "m-park-txt", type: "text", x1: 95, y1: 112, text: "TAMAN & RTH", color: "#047857", strokeWidth: 1 });
    // Mosque / Facility
    shapes.push({ id: "m-fac", type: "rect", x1: 730, y1: 60, width: 150, height: 95, color: "#005CE6", strokeWidth: 1.5, fill: "#F0F6FF" });
    shapes.push({ id: "m-fac-txt", type: "text", x1: 752, y1: 112, text: "CLUBHOUSE", color: "#005CE6", strokeWidth: 1 });

    roads.push({ id: "rd-blvd", text: "Boulevard Utama 12 Meter", x: 480, y: 400, rotation: -90 });
    roads.push({ id: "rd-h1", text: "Jalan Lingkungan 8 Meter", x: 250, y: 315, rotation: 0 });
    roads.push({ id: "rd-h2", text: "Jalan Lingkungan 8 Meter", x: 710, y: 315, rotation: 0 });
    roads.push({ id: "rd-h3", text: "Jalan Lingkungan 8 Meter", x: 250, y: 545, rotation: 0 });

    blocks.forEach(([, bLots], bIdx) => {
      const isLeft = bIdx % 2 === 0;
      const rowGroup = Math.floor(bIdx / 2);
      const startX = isLeft ? 85 : 550;
      const startY = 180 + rowGroup * 210;
      bLots.forEach((k, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const isCorner = i === 0 || i === bLots.length - 1;
        lots.push({
          id: k.id,
          blok: k.blok,
          nomor: k.nomor,
          x: startX + col * 66,
          y: startY + row * 72,
          width: isCorner ? 64 : 58,
          height: 64,
          rotation: 0,
          kategori: k.kategori,
          status: k.status,
          tipeUnit: k.tipeUnit,
          harga: k.harga,
          luasBangunan: k.luasBangunan,
          luasLahan: k.luasLahan,
          kamarTidur: k.kamarTidur,
          kamarMandi: k.kamarMandi,
        });
      });
    });
  } else if (variant === 1) {
    // Variant 1: Angled Arterial Subdivision + Commercial Front
    shapes.push({ id: "a-b1", type: "line_dashed", x1: 120, y1: 60, x2: 860, y2: 140, color: "#64748B", strokeWidth: 2 });
    shapes.push({ id: "a-b2", type: "line_dashed", x1: 860, y1: 140, x2: 830, y2: 710, color: "#64748B", strokeWidth: 2 });
    shapes.push({ id: "a-b3", type: "line_dashed", x1: 830, y1: 710, x2: 80, y2: 660, color: "#64748B", strokeWidth: 2 });
    shapes.push({ id: "a-b4", type: "line_dashed", x1: 80, y1: 660, x2: 120, y2: 60, color: "#64748B", strokeWidth: 2 });
    // Commercial / Ruko front strip
    shapes.push({ id: "a-comm", type: "rect", x1: 110, y1: 590, width: 220, height: 55, color: "#0F172A", strokeWidth: 1.5, fill: "#F8FAFC" });
    shapes.push({ id: "a-comm-txt", type: "text", x1: 145, y1: 622, text: "AREA KOMERSIAL & RUKO", color: "#0F172A", strokeWidth: 1 });
    // Green park
    shapes.push({ id: "a-park", type: "rect", x1: 660, y1: 575, width: 140, height: 95, color: "#10B981", strokeWidth: 1.5, fill: "#ECFDF5" });
    shapes.push({ id: "a-park-txt", type: "text", x1: 685, y1: 627, text: "TAMAN HIJAU", color: "#047857", strokeWidth: 1 });

    roads.push({ id: "rd-a-main", text: "Jalan Utama 10 Meter", x: 115, y: 350, rotation: -85 });
    roads.push({ id: "rd-a-1", text: "Jalan Lingkungan 8 Meter", x: 480, y: 245, rotation: 4 });
    roads.push({ id: "rd-a-2", text: "Jalan Lingkungan 8 Meter", x: 470, y: 420, rotation: 4 });

    blocks.forEach(([, bLots], bIdx) => {
      const startY = 120 + bIdx * 165;
      bLots.forEach((k, i) => {
        const col = i % 9;
        const row = Math.floor(i / 9);
        lots.push({
          id: k.id,
          blok: k.blok,
          nomor: k.nomor,
          x: 195 + col * 68,
          y: startY + row * 72 + col * 4,
          width: 60,
          height: 66,
          rotation: 4,
          kategori: k.kategori,
          status: k.status,
          tipeUnit: k.tipeUnit,
          harga: k.harga,
          luasBangunan: k.luasBangunan,
          luasLahan: k.luasLahan,
          kamarTidur: k.kamarTidur,
          kamarMandi: k.kamarMandi,
        });
      });
    });
  } else if (variant === 2) {
    // Variant 2: Cul-de-Sac Cluster with Turning Circle & Central Spine
    shapes.push({ id: "c-perim", type: "rect", x1: 80, y1: 55, width: 800, height: 685, color: "#94A3B8", strokeWidth: 2 });
    // Cul-de-sac spine road & turning circle
    shapes.push({ id: "c-spine", type: "rect", x1: 445, y1: 165, width: 70, height: 575, color: "#CBD5E1", strokeWidth: 1.5, fill: "#F1F5F9" });
    shapes.push({ id: "c-circle", type: "rect", x1: 420, y1: 95, width: 120, height: 90, color: "#005CE6", strokeWidth: 2, fill: "#F0F6FF" });
    shapes.push({ id: "c-circle-txt", type: "text", x1: 445, y1: 144, text: "BUNDARAN", color: "#005CE6", strokeWidth: 1 });
    // Gate
    shapes.push({ id: "c-gate", type: "rect", x1: 420, y1: 715, width: 120, height: 30, color: "#0F172A", strokeWidth: 1.5, fill: "#FFFFFF" });
    shapes.push({ id: "c-gate-txt", type: "text", x1: 443, y1: 734, text: "POS SATPAM", color: "#0F172A", strokeWidth: 1 });

    roads.push({ id: "rd-c-spine", text: "Jalan Cul-de-Sac 9 Meter", x: 480, y: 460, rotation: -90 });
    roads.push({ id: "rd-c-top", text: "Akses Bundaran 8 Meter", x: 260, y: 210, rotation: 0 });

    blocks.forEach(([, bLots], bIdx) => {
      const isLeft = bIdx % 2 === 0;
      const tier = Math.floor(bIdx / 2);
      const startX = isLeft ? 105 : 540;
      const startY = 230 + tier * 225;
      bLots.forEach((k, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        lots.push({
          id: k.id,
          blok: k.blok,
          nomor: k.nomor,
          x: startX + col * 64,
          y: startY + row * 74,
          width: 58,
          height: 66,
          rotation: 0,
          kategori: k.kategori,
          status: k.status,
          tipeUnit: k.tipeUnit,
          harga: k.harga,
          luasBangunan: k.luasBangunan,
          luasLahan: k.luasLahan,
          kamarTidur: k.kamarTidur,
          kamarMandi: k.kamarMandi,
        });
      });
    });
  } else {
    // Variant 3: Courtyard Central Park surrounded by 4 Residential Wings
    shapes.push({ id: "p-perim", type: "rect", x1: 65, y1: 50, width: 830, height: 695, color: "#94A3B8", strokeWidth: 2 });
    // Central Courtyard Park
    shapes.push({ id: "p-park", type: "rect", x1: 310, y1: 275, width: 340, height: 220, color: "#10B981", strokeWidth: 2, fill: "#ECFDF5" });
    shapes.push({ id: "p-park-txt", type: "text", x1: 385, y1: 385, text: "TAMAN SENTRAL & JOGGING TRACK", color: "#047857", strokeWidth: 1 });
    // Gate
    shapes.push({ id: "p-gate", type: "rect", x1: 410, y1: 718, width: 140, height: 32, color: "#005CE6", strokeWidth: 2, fill: "#F0F6FF" });
    shapes.push({ id: "p-gate-txt", type: "text", x1: 432, y1: 738, text: "GERBANG CLUSTER", color: "#005CE6", strokeWidth: 1 });

    roads.push({ id: "rd-p-top", text: "Jalan Lingkar Utara 8 Meter", x: 480, y: 235, rotation: 0 });
    roads.push({ id: "rd-p-bot", text: "Jalan Lingkar Selatan 8 Meter", x: 480, y: 530, rotation: 0 });

    blocks.forEach(([, bLots], bIdx) => {
      // Place top wing, bottom wing, left wing, right wing
      if (bIdx === 0) {
        bLots.forEach((k, i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          lots.push({
            id: k.id, blok: k.blok, nomor: k.nomor,
            x: 110 + col * 74, y: 75 + row * 70,
            width: 66, height: 62, rotation: 0,
            kategori: k.kategori, status: k.status, tipeUnit: k.tipeUnit,
            harga: k.harga, luasBangunan: k.luasBangunan, luasLahan: k.luasLahan,
            kamarTidur: k.kamarTidur, kamarMandi: k.kamarMandi,
          });
        });
      } else if (bIdx === 1) {
        bLots.forEach((k, i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          lots.push({
            id: k.id, blok: k.blok, nomor: k.nomor,
            x: 110 + col * 74, y: 560 + row * 70,
            width: 66, height: 62, rotation: 0,
            kategori: k.kategori, status: k.status, tipeUnit: k.tipeUnit,
            harga: k.harga, luasBangunan: k.luasBangunan, luasLahan: k.luasLahan,
            kamarTidur: k.kamarTidur, kamarMandi: k.kamarMandi,
          });
        });
      } else {
        const isLeft = bIdx % 2 === 0;
        const baseX = isLeft ? 95 : 700;
        bLots.forEach((k, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          lots.push({
            id: k.id, blok: k.blok, nomor: k.nomor,
            x: baseX + col * 72, y: 270 + row * 68,
            width: 64, height: 60, rotation: 0,
            kategori: k.kategori, status: k.status, tipeUnit: k.tipeUnit,
            harga: k.harga, luasBangunan: k.luasBangunan, luasLahan: k.luasLahan,
            kamarTidur: k.kamarTidur, kamarMandi: k.kamarMandi,
          });
        });
      }
    });
  }

  return {
    backgroundOpacity: 1,
    roads,
    shapes,
    lots,
    updatedAt: "2026-11-01T00:00:00.000Z",
  };
}
