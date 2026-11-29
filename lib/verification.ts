import { StageStatus } from "@prisma/client";

export interface StepDocument {
  id: string;
  stepNumber: number;
  stageKey: StageStatus;
  stageTitle: string;
  docTitle: string;
  fileName: string;
  fileUrl: string;
  fileType: "image" | "pdf";
  uploadedAt: string;
  uploadedBy: string;
  status: "PENDING" | "VERIFIED" | "REVISION";
  verifiedBy?: string;
  verifiedAt?: string;
  adminNotes?: string;
}

export const INITIAL_STEP_DOCUMENTS: StepDocument[] = [
  {
    id: "doc-step-1",
    stepNumber: 1,
    stageKey: "BOOKING_FEE",
    stageTitle: "1. Booking Fee",
    docTitle: "Bukti Transfer Booking Fee Rp 300.000",
    fileName: "bukti_transfer_booking_saloka.jpg",
    fileUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-01T08:15:00.000Z",
    uploadedBy: "Rudi Hermawan (Buyer)",
    status: "VERIFIED",
    verifiedBy: "Hendra Wijaya (Admin)",
    verifiedAt: "2025-05-01T09:30:00.000Z",
    adminNotes: "Dana Rp 300.000 terverifikasi masuk ke rekening penampung Saloka Escrow.",
  },
  {
    id: "doc-step-2a",
    stepNumber: 2,
    stageKey: "BERKAS_KPR",
    stageTitle: "2. Berkas KPR",
    docTitle: "KTP Elektronik & Kartu Keluarga",
    fileName: "ktp_kk_rudi_hermawan.jpg",
    fileUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-02T10:00:00.000Z",
    uploadedBy: "Rudi Hermawan (Buyer)",
    status: "VERIFIED",
    verifiedBy: "Siti Rahmawati (Admin)",
    verifiedAt: "2025-05-02T14:00:00.000Z",
    adminNotes: "Data NIK valid terhubung sistem Dukcapil.",
  },
  {
    id: "doc-step-2b",
    stepNumber: 2,
    stageKey: "BERKAS_KPR",
    stageTitle: "2. Berkas KPR",
    docTitle: "Slip Gaji 3 Bulan & Surat Keterangan Kerja",
    fileName: "slip_gaji_3bulan_terakhir.jpg",
    fileUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-02T10:15:00.000Z",
    uploadedBy: "Rudi Hermawan (Buyer)",
    status: "VERIFIED",
    verifiedBy: "Hendra Wijaya (Admin)",
    verifiedAt: "2025-05-02T15:30:00.000Z",
    adminNotes: "Penghasilan neto di atas rasio DSR 40% plafon KPR.",
  },
  {
    id: "doc-step-3",
    stepNumber: 3,
    stageKey: "SLIK_OJK",
    stageTitle: "3. SLIK OJK",
    docTitle: "Hasil Verifikasi IDEB / SLIK OJK Score Kol-1",
    fileName: "ideb_slik_ojk_kol1_clean.jpg",
    fileUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-04T11:00:00.000Z",
    uploadedBy: "Analis Kredit Bank Mandiri",
    status: "VERIFIED",
    verifiedBy: "Siti Rahmawati (Admin)",
    verifiedAt: "2025-05-04T16:00:00.000Z",
    adminNotes: "Riwayat kredit bersih Kol-1 tanpa tunggakan pinjaman online atau kartu kredit.",
  },
  {
    id: "doc-step-4",
    stepNumber: 4,
    stageKey: "SP3K_BANK",
    stageTitle: "4. SP3K Bank",
    docTitle: "Surat Penegasan Persetujuan Penyediaan Kredit (SP3K)",
    fileName: "sp3k_mandiri_kpr_rp405jt.jpg",
    fileUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-08T09:00:00.000Z",
    uploadedBy: "Bambang Irawan (Sales Officer Bank)",
    status: "PENDING", // currently waiting for admin verification!
    adminNotes: "Menunggu validasi plafon Rp 405.000.000 dan suku bunga fixed 5.5%.",
  },
  {
    id: "doc-step-5",
    stepNumber: 5,
    stageKey: "ESCROW_SYNC",
    stageTitle: "5. Escrow Saloka",
    docTitle: "Konfirmasi Setoran Uang Muka DP Minimal 5% ke Escrow",
    fileName: "rekening_escrow_dp_saloka.jpg",
    fileUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-10T14:00:00.000Z",
    uploadedBy: "Rudi Hermawan (Buyer)",
    status: "PENDING",
  },
  {
    id: "doc-step-6",
    stepNumber: 6,
    stageKey: "AKAD_KREDIT",
    stageTitle: "6. Akad Kredit",
    docTitle: "Draft Perjanjian Kredit & Jadwal Akad Notaris",
    fileName: "draft_perjanjian_kredit_bank.jpg",
    fileUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-12T10:00:00.000Z",
    uploadedBy: "Kantor Notaris R. Hartono, SH",
    status: "PENDING",
  },
  {
    id: "doc-step-7",
    stepNumber: 7,
    stageKey: "AJB_DISBURSE",
    stageTitle: "7. AJB Notaris",
    docTitle: "Akta Jual Beli (AJB) & Berkas Pencairan Komisi 3%",
    fileName: "akta_jual_beli_notaris_ajb.jpg",
    fileUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-15T09:30:00.000Z",
    uploadedBy: "Kantor Notaris R. Hartono, SH",
    status: "PENDING",
  },
  {
    id: "doc-step-8",
    stepNumber: 8,
    stageKey: "BAST_KUNCI",
    stageTitle: "8. BAST Kunci",
    docTitle: "Berita Acara Serah Terima & Dokumen Garansi Bangunan",
    fileName: "bast_serah_kunci_garansi_developer.jpg",
    fileUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    fileType: "image",
    uploadedAt: "2025-05-18T13:00:00.000Z",
    uploadedBy: "PT Saloka Graha Perkasa (Developer)",
    status: "PENDING",
  },
];

const STORAGE_KEY = "roomakita_step_docs_trx88129";

export function loadStepDocuments(): StepDocument[] {
  if (typeof window === "undefined") return INITIAL_STEP_DOCUMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return INITIAL_STEP_DOCUMENTS;
}

export function saveStepDocuments(docs: StepDocument[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
    window.dispatchEvent(new Event("step-docs-changed"));
  } catch {
    // fallback
  }
}

