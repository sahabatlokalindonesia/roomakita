"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Clock,
  Lock,
  ChevronDown,
  ChevronUp,
  Bot,
  HelpCircle,
  FileText,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import {
  setAuthSession,
  authenticateDemo,
  DEMO_PITCH_ACCOUNTS,
  AuthSession,
} from "@/lib/auth";

const FAQ_ITEMS = [
  {
    question: "Apakah bisa langsung login menggunakan akun Saloka.id?",
    answer:
      "Integrasi Single Sign-On (SSO) langsung dengan akun pusat Saloka.id saat ini sedang dalam roadmap sinkronisasi data Saloka Group. Untuk saat ini, Anda dapat login menggunakan ID/email terdaftar atau memilih salah satu akun demo pada panel 'Simulasi Login Role' untuk mencoba role User maupun Admin.",
  },
  {
    question: "Berapa batas minimal Uang Muka (DP) dan apakah bisa 0%?",
    answer:
      "Uang Muka (DP) di RoomaKita strictly minimal 5% (tidak bisa 0%). Kebijakan ini mengikuti regulasi prudensial perbankan rekanan (Mandiri, BCA, BRI, BNI) dan Saloka Group untuk menjamin validitas pengajuan kredit serta memperbesar peluang diterbitkannya SP3K bank.",
  },
  {
    question: "Bagaimana cara kerja Booking Fee Rp 300.000 & Hak Tahan 6 Bulan?",
    answer:
      "Dengan menyetorkan booking commitment fee Rp 300.000, unit rumah yang Anda pilih dijamin tidak akan ditawarkan kepada calon pembeli lain selama masa evaluasi KPR hingga 180 hari (6 bulan). Dana tersimpan aman di rekening penampung resmi Saloka Safe Escrow.",
  },
  {
    question: "Bagaimana tahapan 8 proses pembelian rumah hingga serah kunci?",
    answer:
      "Alur terdiri dari 8 tahap transparan: (1) Booking Fee Rp 300.000, (2) Pengumpulan Berkas KPR, (3) Pemeriksaan SLIK OJK, (4) Penerbitan SP3K Bank, (5) Sinkronisasi Rekening Escrow Saloka, (6) Penandatanganan Akad Kredit Bank, (7) Akta Jual Beli (AJB) Notaris & Pencairan Komisi, dan (8) Berita Acara Serah Terima (BAST) & Serah Kunci.",
  },
  {
    question: "Berapa pembagian komisi referral untuk mitra agen?",
    answer:
      "Dari total alokasi komisi 3%: 1% merupakan operational fee platform RoomaKita, dan 2% merupakan referral commission pool yang didistribusikan ke 5 level silsilah jaringan (Level 1: 50%, Level 2: 25%, Level 3: 12.5%, Level 4: 6.25%, Level 5: 6.25%) dengan pemotongan otomatis pajak PPh 21 CoreTax.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [salokaId, setSalokaId] = useState("customer@rumahkita.demo");
  const [password, setPassword] = useState("RumahKita123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [salokaSsoId, setSalokaSsoId] = useState("saloka_sayyid");
  const [ssoLoading, setSsoLoading] = useState(false);

  const routeByRole = (role: AuthSession["role"]) => {
    if (role === "ADMIN") return "/approvals";
    if (role === "DEVELOPER") return "/properties";
    return "/dashboard";
  };

  const handleSalokaSso = async (targetId?: string) => {
    const idToAuth = (targetId || salokaSsoId).trim();
    if (!idToAuth) {
      setErrorMsg("Masukkan Saloka ID terlebih dahulu.");
      return;
    }
    setErrorMsg(null);
    setSsoLoading(true);
    try {
      const res = await fetch("/api/auth/saloka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ salokaId: idToAuth }),
      });
      const data = await res.json();
      if (!res.ok || !data.user) {
        setErrorMsg(data.error || "Saloka ID tidak ditemukan.");
        setSsoLoading(false);
        return;
      }
      const session: AuthSession = {
        salokaId: data.user.salokaId,
        fullName: data.user.fullName,
        role: data.user.role,
        email: `${data.user.salokaId}@saloka.id`,
        deskripsi: data.user.role === "ADMIN" ? "Admin Saloka Group" : "Akun Terhubung Saloka SSO",
      };
      setAuthSession(session);
      router.push(routeByRole(session.role));
    } catch {
      setErrorMsg("Gagal terhubung ke endpoint SSO Saloka.");
      setSsoLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result = authenticateDemo(salokaId, password);
    if (!result.ok || !result.session) {
      setErrorMsg(result.error || "Gagal masuk. Periksa kembali kredensial Anda.");
      return;
    }
    setLoading(true);
    setAuthSession(result.session);
    setTimeout(() => {
      router.push(routeByRole(result.session!.role));
    }, 350);
  };

  const handleQuickSwitch = (acc: AuthSession) => {
    setErrorMsg(null);
    setSalokaId(acc.email);
    setPassword(acc.password || "RumahKita123");
    setLoading(true);
    setAuthSession(acc);
    setTimeout(() => {
      router.push(routeByRole(acc.role));
    }, 300);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const openCsAi = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-cs-ai"));
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F8FAFC] overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col gap-8">
        {/* Top Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2E8F0] gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-white text-[#005CE6] border border-[#E2E8F0]">
                Portal Masuk & Panduan
              </span>
              <span className="text-xs text-[#64748B]">
                Ekosistem Properti Terintegrasi Saloka Group
              </span>
            </div>
            <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
              Akses Akun & Panduan Pengguna
            </h1>
          </div>

          <button
            type="button"
            onClick={openCsAi}
            className="self-start sm:self-auto px-3.5 py-2 rounded-md bg-white hover:bg-[#F1F5F9] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Bot className="w-4 h-4 text-[#0099E5]" />
            <span>Butuh Bantuan? Tanya CS AI</span>
          </button>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Login Card & Role Switcher */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-[#E2E8F0] p-6 sm:p-7 shadow-xs flex flex-col gap-6">
            <div className="text-left flex flex-col gap-1.5 pb-3 border-b border-[#E2E8F0]">
              <img
                src="/images/logo-roomakita.webp"
                alt="RoomaKita.com"
                className="h-9 w-auto object-contain self-start mb-1"
              />
              <h2 className="text-lg font-bold text-[#0F172A] tracking-tight">
                Masuk ke Akun RoomaKita
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Kelola portofolio unit, lacak progres 8 tahap KPR, mutasi komisi wallet, atau persetujuan dokumen.
              </p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-3.5">
              {errorMsg && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0F172A]">
                  Email atau Username
                </label>
                <input
                  type="text"
                  value={salokaId}
                  onChange={(e) => setSalokaId(e.target.value)}
                  placeholder="customer@rumahkita.demo"
                  required
                  className="text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#0F172A]">
                    Kata Sandi
                  </label>
                  <span className="text-[11px] text-[#005CE6] hover:underline cursor-pointer">
                    Lupa sandi?
                  </span>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg pl-3.5 pr-10 py-2.5 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    className="absolute right-3 top-2.5 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#64748B] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#CBD5E1] text-[#005CE6] focus:ring-[#005CE6]"
                />
                <span>Ingat sesi demo di perangkat ini</span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="mt-1 w-full py-2.5 rounded-md bg-[#005CE6] hover:bg-[#0047B3] text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? "Memverifikasi Kredensial..." : "Masuk ke Sistem"}
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-1 text-center text-xs text-[#64748B]">
                Belum memiliki akun?{" "}
                <Link href="/register" className="text-[#005CE6] font-bold hover:underline">
                  Daftar akun baru
                </Link>
              </div>
            </form>

            {/* Saloka SSO Login Section */}
            <div className="border-t border-[#E2E8F0] pt-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#0F172A] uppercase tracking-wider">
                  Masuk dengan Akun Saloka (SSO)
                </span>
                <span className="text-[10px] font-semibold text-[#005CE6]">/api/auth/saloka</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={salokaSsoId}
                  onChange={(e) => setSalokaSsoId(e.target.value)}
                  placeholder="Contoh: saloka_sayyid"
                  className="flex-1 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#005CE6]"
                />
                <button
                  type="button"
                  disabled={ssoLoading}
                  onClick={() => handleSalokaSso()}
                  className="px-3 py-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {ssoLoading ? "Memverifikasi..." : "Login SSO"}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["saloka_sayyid", "saloka_rudi", "saloka_budi", "admin_hendra"].map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => {
                      setSalokaSsoId(sid);
                      handleSalokaSso(sid);
                    }}
                    className="px-2 py-1 rounded bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#005CE6] text-[10px] font-semibold text-[#475569] hover:text-[#005CE6] cursor-pointer transition-colors"
                  >
                    @{sid}
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Demo Accounts Section */}
            <div className="border-t border-[#E2E8F0] pt-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#0F172A] uppercase tracking-wider">
                  Akun Demo Presentasi (1-Klik)
                </span>
                <span className="text-[10px] text-[#64748B]">Sandi: <code className="font-mono font-bold text-[#005CE6]">RumahKita123</code></span>
              </div>

              <div className="flex flex-col gap-2">
                {DEMO_PITCH_ACCOUNTS.map((acc) => {
                  const roleLabel =
                    acc.role === "ADMIN" ? "Admin" : acc.role === "DEVELOPER" ? "Developer" : "Customer";
                  return (
                    <div
                      key={acc.salokaId}
                      className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#0F172A]">{roleLabel}</span>
                          <span className="text-[10px] text-[#64748B] truncate">{acc.email}</span>
                        </div>
                        <p className="text-[10px] text-[#64748B] truncate">{acc.deskripsi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickSwitch(acc)}
                        className="shrink-0 px-2.5 py-1.5 rounded-md bg-white hover:bg-[#005CE6] text-[#005CE6] hover:text-white border border-[#005CE6]/30 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Login sebagai {roleLabel}
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="text-[10px] text-[#94A3B8]">
                Catatan: Kredensial di atas khusus untuk simulasi demo lokal/pitching dan bukan kredensial produksi.
              </p>
            </div>
          </div>

          {/* Right Column: Panduan Awal Registrasi & FAQ Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Panduan Awal Registrasi Card */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col gap-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-[#F8FAFC] text-[#006397] flex items-center justify-center font-bold">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">
                      Panduan Awal Registrasi & Onboarding
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Langkah ringkas bagi pengguna baru untuk memulai di platform RoomaKita.
                    </p>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  4 Langkah Cepat
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0099E5] text-white text-[11px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">
                      e-KYC Dukcapil & NPWP
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Masukkan NIK 16 digit untuk verifikasi otomatis Dukcapil. Tambahkan NPWP untuk potongan pajak PPh 21 istimewa 2.5%.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0099E5] text-white text-[11px] font-bold flex items-center justify-center">
                      2
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">
                      Simulasi KPR (DP Min. 5%)
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Gunakan slider interaktif untuk menentukan DP minimal 5% (tidak bisa 0%) serta tenor pinjaman 1 s.d. 30 tahun.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0099E5] text-white text-[11px] font-bold flex items-center justify-center">
                      3
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">
                      Booking Fee Rp 300.000
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Kunci unit idaman Anda dengan komitmen Rp 300.000 dan dapatkan Hak Tahan Eksklusif 6 Bulan dilindungi Saloka Escrow.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0099E5] text-white text-[11px] font-bold flex items-center justify-center">
                      4
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">
                      Pantau 8 Tahap & Komisi
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Pantau transparan 8 tahapan beli rumah hingga serah kunci, dan nikmati sistem bagi hasil referral 5-level bagi mitra agen.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#0099E5]" />
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Tanya Jawab Seputar Registrasi & KPR (FAQ)
                  </h3>
                </div>
                <span className="text-[11px] text-[#64748B]">
                  Paling sering ditanyakan
                </span>
              </div>

              <div className="flex flex-col divide-y divide-[#E2E8F0]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between text-left gap-3 group cursor-pointer"
                      >
                        <span className="text-xs font-bold text-[#0F172A] group-hover:text-[#0099E5] transition-colors">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#0099E5] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <p className="mt-2 text-xs text-[#475569] leading-relaxed bg-[#F8FAFC] p-3 rounded-md border border-[#E2E8F0]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* CS AI Banner Link */}
              <div className="mt-2 p-3.5 rounded-lg bg-[#F8FAFC]/50 border border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-[#0099E5] text-white flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#006397] block">
                      Masih ada pertanyaan lain?
                    </span>
                    <span className="text-[11px] text-[#475569]">
                      Tanya langsung ke asisten cerdas CS AI RoomaKita yang aktif 24/7.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openCsAi}
                  className="px-3 py-1.5 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  Buka CS AI
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
