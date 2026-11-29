# RoomaKita.id - Spesifikasi Arsitektur Sistem & Proses Bisnis (ARCHITECTURE.md)

Dokumen ini disusun sebagai panduan arsitektur definitif bagi **Google Antigravity Agent**, insinyur perangkat lunak, dan **CS AI Assistant** untuk memahami seluruh logika backend, integrasi pihak ketiga, tata kelola kepatuhan, mesin komisi referral berjenjang, hingga penanganan kondisi batas (*edge cases*) secara presisi berdasarkan dokumen resmi `RoomaKita.id Arsitektur & Alur Proses (ID).pdf`.

---

## 1. Entitas & Batasan Arsitektur Sistem (Bab A)

### 1.1 Entitas Perusahaan & Ekosistem Saloka
* **Satu Entitas Hukum**: RoomaKita.id dan Saloka bernaung di bawah satu PT/badan hukum yang sama.
* **Single Source of Truth**: Saloka bertindak sebagai sistem otoritatif pusat (*SSO*) untuk:
  1. Akun pengguna (*Identity & Authentication*)
  2. Saldo Koin Saloka (kurs tetap Rp 1.500 / koin)
  3. Struktur Pohon Referal Jaringan (*Referral Tree Master*)

### 1.2 Empat (4) Jenis Pengguna & Wewenang
1. **Pembeli / Member (Level 1)**: Pengguna terdaftar untuk mencari unit, simulasi KPR, melakukan booking unit (Rp 300.000), membeli rumah, dan memiliki hak menerima komisi referal Level 1 (Direct).
2. **Member Agency (Level 2 - Upgraded)**: Member yang membayar biaya lisensi upgrade Rp 700.000 untuk membuka hak penuh menerima komisi referral Level 2 hingga Level 5 pada transaksi properti.
3. **Pengembang / Penjual (Developer / Vendor)**: Pihak penyedia unit properti (primer, sekunder, atau kavling) yang wajib lolos verifikasi legalitas izin usaha (NIB) dan sertifikat tanah (SHM/HGB bebas sengketa).
4. **Admin Perusahaan (Four-Eyes Governance)**:
   * **Superadmin**: Akses audit eksekutif dan konfigurasi global.
   * **Admin Finance (Maker)**: Inisiator validasi mutasi escrow, pencairan komisi (*payout*), dan pelaporan pajak Coretax.
   * **Admin Legal (Checker)**: Pemeriksa yuridis sertifikat pertanahan dan penandatangan ganda AJB Notaris.

### 1.3 Enam (6) Integrasi Pihak Luar
1. **Payment Gateway / Escrow**: Pengelolaan pembayaran masuk (koin/rupiah) dan rekening penampung transaksi properti.
2. **Vendor e-KYC (Dukcapil)**: Verifikasi NIK 16 digit dan *liveness detection* wajah secara instan.
3. **Notaris / PPAT & BPN (Kantor Pertanahan)**: Pengecekan sertifikat (Sentuh Tanahku) serta penandatanganan fisik offline akta PPJB & AJB.
4. **Bank Rekanan KPR**: Suku bunga promo tetap (Mandiri, BCA, BRI, BNI Griya) dan penerbitan SP3K resmi.
5. **Gateway Notifikasi (Email / WhatsApp API)**: Peringatan real-time tahapan transaksi, expiry booking, dan mutasi komisi.
6. **DJP Coretax**: Ekspor data elektronik bukti potong PPh 21 (Bupot) Pasal 17.

### 1.4 Kepatuhan & Keamanan
* **Strict RBAC & MFA**: Multi-Factor Authentication wajib bagi seluruh akun level Admin.
* **Privasi Data (UU PDP No. 27/2022 & ISO 27001)**: Enkripsi at-rest & in-transit untuk NIK KTP, KK, dan NPWP.
* **Append-Only Immutable Ledger**: Seluruh pergerakan saldo dompet dicatat menggunakan *double-entry bookkeeping* tanpa opsi hapus/edit (hanya jurnal pembalik).

---

## 2. Dekonstruksi 14 Fitur Inti (F1 – F14) (Bab B)

| ID Fitur | Nama Fitur | Spesifikasi Logika & Ketentuan Teknis |
| :--- | :--- | :--- |
| **F1** | **Pendaftaran & SSO Saloka** | Pendaftaran menggunakan SSO Saloka dengan biaya masuk 200 koin Saloka (@ Rp 1.500) atau Rp 300.000 via gateway. Biaya ini otomatis menjadi saldo awal dompet pengguna (Rp 300.000) dan menempatkan akun sebagai Member (Level 1). |
| **F2** | **Sinkronisasi Pohon Referal** | Pohon referal dikelola oleh Saloka. RoomaKita menyimpan salinan lokal dan mengambil *snapshot* silsilah pohon saat suatu event transaksi terjadi agar komisi terkunci adil. Sinkronisasi berkala via daily job. |
| **F3** | **Komisi Referal Pendaftaran** | Pendaftaran member baru memicu komisi hingga 5 level upline (maksimal total Rp 200.000):<br>• L1: Rp 100.000 (maks. 10 trigger)<br>• L2: Rp 50.000 (maks. 100 trigger)<br>• L3: Rp 25.000 (maks. 1.000 trigger)<br>• L4: Rp 15.000 (maks. 10.000 trigger)<br>• L5: Rp 10.000 (maks. 100.000 trigger) |
| **F4** | **Upgrade Agency** | Biaya Rp 700.000 via gateway untuk mengubah status Member menjadi Agency (Level 2).<br>• Rp 300.000 (42,9%) dibagikan ke 5 level upline (L1: Rp 150rb, L2: Rp 75rb, L3: Rp 37,5rb, L4: Rp 22,5rb, L5: Rp 15rb).<br>• Rp 400.000 (57,1%) menjadi pendapatan perusahaan. |
| **F5** | **Komisi Referal Transaksi Penjualan** | Setiap penjualan properti memotong komisi **3% dari harga unit**:<br>• **2.0%** untuk 5 level upline: L1 = 1.0%, L2 = 0.5%, L3 = 0.25%, L4 = 0.15%, L5 = 0.10%.<br>• **1.0%** kas platform RoomaKita.<br>• *Aturan Kualifikasi*: Member biasa hanya berhak L1. Hak L2–L5 hanya untuk akun berstatus Agency. Jatah level kosong atau Member biasa dialihkan ke `platformEarnings` (bukan roll-up). |
| **F6** | **Buku Besar Dompet (Append-Only)** | Sistem double-entry immutable. Koreksi transaksi salah wajib menggunakan jurnal pembalik (*reversal entry*). |
| **F7** | **Payout Komisi & Pemotongan Pajak** | Komisi vested hanya dapat dicairkan jika profil memiliki NIK/NPWP valid. PPh 21 Pasal 17 atas 50% bruto (efektif 2.5% dengan NPWP, 3.0% tanpa NPWP / penalti 20%) serta integrasi dokumen elektronik Coretax. |
| **F8** | **Listing & Verifikasi Properti** | Listing rumah primer, sekunder, dan kavling. Baru tayang ke publik setelah Admin memvalidasi izin developer (NIB) dan keaslian sertifikat tanah (SHM/HGB via Sentuh Tanahku/BPN). |
| **F9** | **Pencarian & Detail Listing** | Mobile-first SSR/SEO, filter legalitas & harga, serta kalkulator KPR dengan Uang Muka (DP) **strictly minimal 5% (tidak bisa 0%)** dan tenor 1–30 tahun. |
| **F10** | **Booking Rumah (Unit Hold)** | Menggunakan saldo dompet Rp 300.000 untuk menahan (*lock*) unit selama 6 bulan (180 hari) terhitung `holdExpiresAt = now() + 6 bulan`. Biaya menjadi bagian dari harga beli (PP 12/2021). |
| **F11** | **8 Tahap Transaksi Properti** | 1. Booking Aktif (lock 6 bulan)<br>2. Tinjau Dokumen Legal<br>3. Pilihan Pembayaran (Cash/Bertahap/KPR)<br>4. Uang Muka ke Rekening Escrow<br>5. PPJB di Notaris<br>6. Pelunasan / Pencairan KPR Bank<br>7. AJB di PPAT & Pajak (Titik pemicu komisi 3% & status VESTED)<br>8. Serah Terima Kunci (BAST) & Selesai. |
| **F12** | **Verifikasi e-KYC Identitas** | Pencocokan NIK KTP dan uji liveness via API Dukcapil dengan persetujuan pemrosesan data pribadi (UU PDP). |
| **F13** | **Persetujuan Four-Eyes** | Maker (Admin Finance) + Checker (Admin Legal) untuk aksi berisiko: pencairan komisi besar, validasi AJB Tahap 7, dan penyesuaian saldo. |
| **F14** | **Pemeriksaan Hierarki Role & Rank** | Pengecekan otorisasi ganda: periksa Role (User vs Admin), lalu evaluasi Rank (Member vs Agency) saat menentukan pembagian hak komisi L2–L5. |

---

## 3. Diagram Aliran Uang & Interaksi Mesin Komisi (Bab C & D)

```
[Aliran 1: Registrasi Member (F1)]
User Bayar Rp 300.000 (Tunai / 200 Koin Saloka @ Rp 1.500)
  ├──> Rp 300.000 otomatis menjadi Saldo Dompet User (dapat untuk Booking F10)
  └──> Mesin Komisi membayar upline L1-L5 (maks. total Rp 200.000)
         • L1: Rp 100.000 (maks. 10 trigger)
         • L2: Rp 50.000 (maks. 100 trigger)
         • L3: Rp 25.000 (maks. 1.000 trigger)
         • L4: Rp 15.000 (maks. 10.000 trigger)
         • L5: Rp 10.000 (maks. 100.000 trigger)

[Aliran 2: Upgrade Lisensi Agency (F4)]
Member Bayar Rp 700.000 via Payment Gateway
  ├──> Rp 300.000 (42.9%) dibagikan ke 5 Upline:
  │      • L1: Rp 150.000
  │      • L2: Rp 75.000
  │      • L3: Rp 37.500
  │      • L4: Rp 22.500
  │      • L5: Rp 15.000
  └──> Rp 400.000 (57.1%) menjadi Pendapatan Kas Perusahaan RoomaKita

[Aliran 3: Transaksi Rumah Selesai di AJB (F5, F11)]
Pembeli Bayar Harga Rumah via Rekening Escrow Saloka
  └──> Komisi 3% Dipotong di Tahap 7 (AJB Notaris):
        ├── 2.0% untuk 5 Level Upline:
        │     • L1: 1.00% (Member & Agency berhak)
        │     • L2: 0.50% (Hanya akun Agency)
        │     • L3: 0.25% (Hanya akun Agency)
        │     • L4: 0.15% (Hanya akun Agency)
        │     • L5: 0.10% (Hanya akun Agency)
        │     *Jika Upline L2-L5 berstatus Member biasa atau kosong,
        │      komisi dialihkan ke platformEarnings (breakaway system).
        └── 1.0% + (Jatah komisi yang dialihkan) masuk Kas Platform RoomaKita

[Aliran 4: Payout Saldo Vested (F7)]
Saldo Komisi Vested di Dompet
  ├──> Potong PPh 21 Otomatis:
  │      • 2.5% jika NPWP Valid (PPh 21 Pasal 17 atas 50% bruto)
  │      • 3.0% jika Tanpa NPWP (Penalti 20% lebih tinggi)
  └──> Transfer Bersih ke Rekening Bank Mitra via Payment Gateway + Terbit e-Bupot
```

---

## 4. Logika Batas & Keputusan Desain di Codebase (Bab Review Hal. 30)

1. **Handling Kegagalan Bayar (Rollback)**:
   * Jika transaksi payment gateway (F1, F4, F10) mengalami `FAILED` atau `EXPIRED`, status transaksi langsung diubah tanpa memotong kuota booking unit dan saldo dompet tidak terdebet.
2. **Aturan Hak Komisi Member vs Agency (Breakaway Rule)**:
   * Jika upline di Level 2 hingga Level 5 masih berpangkat `MEMBER` (belum upgrade ke `AGENCY`), sistem **TIDAK** meneruskan hak komisi tersebut ke level atasnya (*no roll-up*).
   * Nilai komisi tersebut secara mutlak dialokasikan ke `platformEarnings` (pendapatan platform RoomaKita).
3. **Masa Tahan Booking (Unit Lock Expiration)**:
   * Saat user melakukan booking lock Rp 300.000, sistem menetapkan `holdExpiresAt = now() + 6 bulan`.
   * Jika dalam waktu 6 bulan calon pembeli tidak menyetorkan uang muka (Tahap 4 Escrow), masa tahan kedaluwarsa dan status unit dikembalikan menjadi `AVAILABLE`.
4. **Trigger Komisi Transaksi Properti**:
   * Komisi 3% penjualan properti **HANYA** dipicu ketika transaksi secara sah mencapai **Tahap 7 (AJB_DISBURSE)** yang ditandatangani oleh Notaris/PPAT dan disahkan oleh Maker (Finance) serta Checker (Legal).
   * Pada titik ini entri mutasi di `WalletLedger` berubah status menjadi `isVested = true`.
