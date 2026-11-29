# RoomaKita.id Design System Specification (DESIGN.md)

**Status:** Paten Resmi Rekayasa Frontend  
**Arsitektur UI:** Modern Human-Engineered (shadcn/ui & Tailwind CSS Standards)  
**Target Platform:** RoomaKita.id (Ekosistem Proptech Saloka Group)  

---

## 1. Filosofi Rekayasa: Strictly Human-Engineered

RoomaKita.id mengadopsi standar desain antarmuka finansial dan proptech tingkat institusi (setara Jenius BTPN, Stripe, Linear, dan Vercel shadcn/ui). Seluruh antarmuka dirancang untuk memancarkan kepatuhan legal, transparansi mutasi keuangan, dan keterbacaan data yang akurat.

### 🚫 Aturan Mutlak Pencegahan "AI Slop" (Anti-Patterns)

| AI Anti-Pattern | Standar Paten RoomaKita.id | Alasan Teknis |
| :--- | :--- | :--- |
| **Glassmorphism / Blurry Cards** (`backdrop-blur`, `bg-white/80`) | **Solid White Card (`#FFFFFF`)** dengan border padat 1px `#E2E8F0` | Menghilangkan artefak render GPU lambat, meningkatkan kontras keterbacaan data properti dan angka rupiah. |
| **Excessive Bubble Pills** (`rounded-full` pada navbar/kartu) | **Strict 8px (`rounded-lg`)** untuk kartu, **6px (`rounded-md`)** untuk tombol/input, **4px (`rounded`)** untuk badge | Menghilangkan kesan mainan/prototipe cepat, menciptakan estetika enterprise yang rapi dan terukur. |
| **Typewriter Slop Font** (`font-mono` pada heading/harga) | **Plus Jakarta Sans** dengan angka tabular (`num-tabular` / `font-variant-numeric: tabular-nums`) | Menghindari angka dengan nol tercoret (*slashed zeros*) yang kaku, menjaga proporsi huruf elegan namun angka tetap sejajar rapi. |
| **Floating Island Navbar** (Navbar kapsul melayang) | **Full-Width Attached Header (`sticky top-0 w-full`)** tinggi 56px (`h-14`) dengan `border-b border-[#E2E8F0]` | Standar navigasi SaaS enterprise dengan ruang horizontal maksimal untuk navigasi multi-modul. |
| **Washed-out / Low-contrast Text** | **High-contrast Slate (`#0F172A`)** untuk teks utama, `#64748B` untuk metadata | Memenuhi kepatuhan aksesibilitas WCAG AAA untuk platform transaksi properti ratusan juta rupiah. |
| **Neon Glow & Pulsing Halos** (`animate-ping`) | **State Transisi Halus (150ms)** dengan feedback warna tegas | Mengutamakan ketenangan fokus pengguna saat mengurus dokumen legal KPR dan persetujuan Four-Eyes. |

---

## 2. Token Palet Warna (Jenius-Accented Palette)

```css
:root {
  /* Jenius Electric Blue Core */
  --color-primary: #0099E5;
  --color-primary-hover: #0084C7;
  --color-primary-light: #E0F2FE;
  --color-primary-dark: #006397;

  /* Surfaces & Canvas */
  --color-canvas: #F8FAFC;        /* Background utama halaman */
  --color-surface: #FFFFFF;       /* Permukaan kartu & formulir */
  --color-surface-muted: #F1F5F9; /* Header tabel & background sekunder */
  --color-border: #E2E8F0;        /* Border presisi 1px */

  /* Text & Contrast */
  --color-text-primary: #0F172A;  /* Slate 900 (Judul, harga, nominal) */
  --color-text-secondary: #64748B;/* Slate 500 (Deskripsi, label kolom) */

  /* Semantic Statuses */
  --color-success: #10B981;       /* SHM Verified, e-Bupot Terbit, Tahap Selesai */
  --color-warning: #F59E0B;       /* Escrow Pending, Unit Terbatas */
  --color-error: #EF4444;         /* Potongan Pajak PPh 21, Ditolak Checker */
  --color-accent: #FF7A00;        /* Komisi Referral 5-Level, Lock Fee */
}
```

---

## 3. Sistem Sudut & Elevasi (Geometry & Elevation Standards)

| Komponen | Border Radius Tailwind | Nilai Piksel | Border & Elevasi |
| :--- | :--- | :--- | :--- |
| **Cards & Panels** | `rounded-lg` | `8px` | `1px solid #E2E8F0`, `box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05)` |
| **Inputs & Selects** | `rounded-lg` | `8px` | `1px solid #E2E8F0`, focus: `border-[#0099E5]` |
| **Buttons & Action Triggers** | `rounded-md` | `6px` | Solid `#0099E5` atau Outline `1px solid #E2E8F0` |
| **Badges & Tags** | `rounded` | `4px` | `1px solid [warna-aksen]`, padding `px-2 py-0.5` |
| **Table Containers** | `rounded-lg` | `8px` | `border border-[#E2E8F0] overflow-hidden` |
| **Step Tracker Markers** | `rounded-md` | `6px` | `w-8 h-8 flex items-center justify-center font-bold` |

---

## 4. Tipografi & Hierarki Format Finansial

- **Typeface Keluarga**: `Space Grotesk`, sans-serif (Google Fonts).
- **Heading Kerning**: `letter-spacing: -0.02em` (`tracking-tight`) diterapkan pada semua tag heading `h1`, `h2`, `h3`.
- **Format Angka Rupiah & Pembukuan**:
  - Dilarang keras menggunakan font monospace mesin tik pada angka display harga.
  - Gunakan class `.num-tabular` yang mengaktifkan `font-variant-numeric: tabular-nums` dan `font-feature-settings: "tnum" 1`.
  - Format angka Indonesia: Pemisah ribuan menggunakan titik (`Rp 300.000`, `Rp 18.450.000`), pemisah desimal menggunakan koma.

---

## 5. Implementasi Spesifik Komponen RoomaKita

### 1. Header & Navigation Bar (`Navbar.tsx`)
- Melekat pada bagian atas halaman (`sticky top-0 z-50`).
- Background putih solid (`#FFFFFF`) tanpa blur, dengan pembatas bawah `1px solid #E2E8F0`.
- Menyediakan breadcrumb ekosistem Saloka di sebelah kiri.
- Link navigasi bergaya tab shadcn (`rounded-md px-3 py-1.5 text-xs font-medium`), link aktif diberi warna latar `#F1F5F9` dengan border tipis `#E2E8F0`.
- Tag saldo dompet dan identitas pengguna terbungkus rapi dengan radius `6px`.

### 2. Stepper Pelacakan 8 Tahap (`StageStepper.tsx`)
- Jalur linear horizontal dengan garis penghubung setebal `2px` (`bg-[#E2E8F0]` atau `bg-[#0099E5]`).
- Indikator nomor/status berupa kotak berukuran 32x32px dengan radius `6px` (`rounded-md`).
- Menampilkan nama tahap, tanggal estimasi, dan status badge flat `4px` yang ringkas.

### 3. Buku Besar Mutasi (`LedgerTable.tsx`)
- Menggunakan struktur tabel murni dengan elemen semantik `<thead>`, `<tbody>`, `<tr>`, `<th>`, dan `<td>`.
- Baris tabel tidak memiliki sudut melengkung internal.
- Padding sel data konsisten: `py-3 px-4`.
- Kolom nominal debit / kredit selalu rata kanan (*right-aligned*) dengan angka tabular.

### 4. Pohon Komisi Referral 5-Level (`ReferralTreeVisualizer.tsx`)
- Tampilan daftar berdensitas tinggi (*high-density list*).
- Setiap level (L1 s.d. L5) menampilkan persentase alokasi resmi (50%, 25%, 12.5%, 6.25%, 6.25%), progres bar horizontal 4px, nominal bruto, potongan PPh 21, dan nominal komisi bersih.

### 5. Kotak Pengawasan Four-Eyes (`FourEyesApprovalCard.tsx`)
- Kartu persetujuan ganda independen dengan dua kompartemen terpisah: **Maker (Pembuat)** dan **Checker (Pemeriksa)**.
- Status tanda tangan digital tertera dengan stempel waktu ISO dan badge verifikasi bergaris tepi padat.
