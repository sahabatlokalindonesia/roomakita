"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, Send, Bot, ChevronRight, Headphones, Ticket, AlertCircle, Loader2 } from "lucide-react";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  ticketMeta?: { ticketNumber: string; category: string; status: string; assignedTo: string };
}

// ponytail: single source of truth FAQ topics & answers
export const FAQ_TOPICS = [
  { id: "reg", title: "Registrasi & Saldo", question: "Bagaimana alur pendaftaran akun, biaya masuk, dan saldo awal dompet?", answer: "Pendaftaran & Saldo Awal Dompet:\n\n• Biaya Masuk: 200 Koin Saloka (kurs tetap Rp 1.500/koin) atau Rp 300.000 via payment gateway resmi.\n• Saldo Awal: Rp 300.000 otomatis menjadi saldo awal dompet dan langsung dapat digunakan untuk mengunci (booking lock) unit rumah.\n• Status Akun: Member kemitraan Saloka Group.\n• Kepatuhan: NIK 16 digit Dukcapil & NPWP untuk tarif pajak komisi 2.5%." },
  { id: "kom_reg", title: "Komisi Pendaftaran", question: "Berapa pembagian komisi referral saat member baru mendaftar?", answer: "Komisi Referral Pendaftaran Member Baru (Total Rp 200.000 ke 5 Level):\n\n• Level 1: Rp 100.000 (maks 10 trigger)\n• Level 2: Rp 50.000 (maks 100 trigger)\n• Level 3: Rp 25.000 (maks 1.000 trigger)\n• Level 4: Rp 15.000 (maks 10.000 trigger)\n• Level 5: Rp 10.000 (maks 100.000 trigger)" },
  { id: "upg", title: "Upgrade Agency", question: "Bagaimana ketentuan upgrade status Member menjadi Agency?", answer: "Upgrade Lisensi Agency (Rp 700.000):\n\n• Membuka hak penuh komisi Level 2 hingga Level 5 dari setiap penjualan unit properti.\n• Alokasi: Rp 300.000 dibagikan ke 5 level upline (L1: Rp 150rb, L2: Rp 75rb, L3: Rp 37.5rb, L4: Rp 22.5rb, L5: Rp 15rb), Rp 400.000 kas operasional platform." },
  { id: "kom_trx", title: "Komisi Properti 3%", question: "Bagaimana skema komisi 3% penjualan properti dan aturan kualifikasi rank?", answer: "Komisi Penjualan Properti 3% (Cair saat Tahap 7 AJB Notaris):\n\n• 1.0%: Kas operasional platform.\n• 2.0%: Pool komisi 5 level upline:\n  - L1: 1.00% (50% dari pool)\n  - L2: 0.50% (25%)\n  - L3: 0.25% (12.5%)\n  - L4: 0.15% (7.5%)\n  - L5: 0.10% (5.0%)\n• Hak L2–L5 khusus Agency. Member biasa hanya terima L1 (jatah L2-L5 breakaway ke platform)." },
  { id: "lock", title: "Booking 6 Bulan", question: "Bagaimana ketentuan booking fee Rp 300.000 dan masa tahan 6 bulan?", answer: "Booking Unit & Hak Tahan 6 Bulan:\n\n• Setor komitmen Rp 300.000 dari saldo dompet.\n• Hak Tahan Eksklusif 180 hari: unit tidak dapat ditawarkan ke pembeli lain.\n• Memotong total harga jual rumah. Jika 6 bulan DP belum disetor, unit otomatis rilis kembali." },
  { id: "dp", title: "Uang Muka Min 5%", question: "Mengapa uang muka (DP) minimal 5% dan tidak bisa 0%?", answer: "Ketentuan DP & KPR RoomaKita:\n\n• DP strictly minimal 5% (tidak bisa 0%) sesuai regulasi prudensial BI, OJK, dan Bank Rekanan (Mandiri, BCA, BRI, BNI) guna mitigasi resiko gagal bayar.\n• Tenor 1–30 tahun, bunga promo fixed mulai 5.5%." },
  { id: "tahap", title: "Alur 8 Tahap", question: "Jelaskan alur lengkap 8 tahap transaksi pembelian rumah hingga serah kunci!", answer: "Alur 8 Tahap Pembelian Properti:\n\n1. Booking Fee Rp 300rb (Hak tahan 6 bulan)\n2. Berkas KPR & finansial\n3. SLIK OJK score\n4. SP3K Bank & DP rekening escrow\n5. PPJB Notaris\n6. Akad Kredit Bank\n7. AJB Notaris & Pajak BPHTB/PPh (Pemicu komisi 3%)\n8. BAST & Serah Terima Kunci" },
  { id: "pajak", title: "Pajak PPh 21 CoreTax", question: "Bagaimana mekanisme pemotongan pajak PPh 21 dan integrasi Coretax?", answer: "Pajak Komisi PPh 21:\n\n• Dasar pengenaan: 50% bruto penghasilan komisi (UU PPh Pasal 17).\n• Tarif: 2.5% dengan NPWP valid; 3.0% tanpa NPWP.\n• Otomatis menerbitkan e-Bupot terhubung sistem DJP Coretax." },
  { id: "four_eyes", title: "Maker & Checker", question: "Apa itu tata kelola persetujuan Four-Eyes (Maker & Checker)?", answer: "Tata Kelola Four-Eyes:\n\nSetiap pencairan dan verifikasi AJB wajib disahkan 2 pihak: Maker (Admin Finance) dan Checker (Admin Legal). Sistem menolak otorisasi tunggal." },
  { id: "ledger", title: "Buku Besar", question: "Bagaimana sistem pencatatan keuangan double-entry dompet RoomaKita?", answer: "Buku Besar Append-Only Ledger:\n\nPrinsip double-entry immutable dengan jejak audit waktu presisi. Koreksi wajib menggunakan Jurnal Pembalik (Reversal Entry)." },
  { id: "role", title: "Peran Pengguna", question: "Sebutkan jenis pengguna di RoomaKita dan pembagian wewenangnya!", answer: "Peran Pengguna: Terdiri dari 2 role utama yaitu USER (Konsumen pembeli properti & mitra kemitraan) dan ADMIN (Administrator back-office & verifikasi)." },
  { id: "batal", title: "Pembatalan Transaksi", question: "Bagaimana penanganan kegagalan pembayaran dan kondisi batas transaksi?", answer: "Ketentuan Pembatalan:\n\nPembayaran gagal/expired otomatis membatalkan transaksi tanpa memotong kuota. Jatah komisi upline belum Agency dialihkan ke platform (breakaway)." },
];

const QUICK_PROMPTS = [
  "Hubungkan ke CS Manusia (Buka Tiket)",
  "Berapa biaya registrasi & saldo awal?",
  "Bagaimana pembagian komisi agen?",
  "Mengapa uang muka KPR minimal 5%?",
  "Bagaimana hak tahan booking 6 bulan?",
  "Jelaskan alur 8 tahap beli rumah!",
  "Berapa potongan pajak PPh 21?",
];

// ponytail: compact keyword matcher
const MATCH_RULES = [
  { match: /cs manusia|manusia|orang|live agent|operator|tiket|ticket|admin cs|cs service|hubungkan/i, isHuman: true },
  { match: /regist|daftar|koin|saldo awal/i, idx: 0 },
  { match: /komisi pendaftaran|pendaftar baru|200/i, idx: 1 },
  { match: /upgrade|agency|700|lisensi/i, idx: 2 },
  { match: /komisi/i, idx: 3 },
  { match: /booking|300|tahan|lock|6 bulan/i, idx: 4 },
  { match: /dp|uang muka|slider|tenor|kpr|5%/i, idx: 5 },
  { match: /tahap|alur|slik|sp3k|bast|kunci/i, idx: 6 },
  { match: /pajak|pph|coretax|npwp|bupot|2\.5/i, idx: 7 },
  { match: /four|maker|checker/i, idx: 8 },
  { match: /ledger|buku besar|double entry/i, idx: 9 },
  { match: /role|pengguna|developer/i, idx: 10 },
  { match: /celah|rollback|batal|gagal/i, idx: 11 },
];

export function CsAiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-welcome",
      sender: "ai",
      text: "Halo! Saya Customer Service RoomaKita.\n\nSaya siap membantu Anda seputar pendaftaran akun, simulasi DP min. 5%, booking fee Rp 300rb (hak tahan 6 bulan), komisi agen, dan alur 8 tahap transaksi.\n\nKlik 'CS Manusia' jika butuh bantuan langsung dari tim representatif Saloka.",
      timestamp: "Baru saja",
    },
  ]);
  const [input, setInput] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    name: "Mochammad Sayyid",
    contact: "+62 812-9876-5432",
    category: "Booking & Hak Tahan",
    subject: "Permintaan Bantuan CS Manusia",
    desc: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showModal]);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener("open-cs-ai", onOpen);
    return () => window.removeEventListener("open-cs-ai", onOpen);
  }, []);

  const openTicketForm = (desc = "") => {
    setTicketForm((prev) => ({ ...prev, desc: desc || prev.desc }));
    setShowModal(true);
  };

  const handleCreateTicket = async (e?: React.FormEvent) => {
    if (e?.preventDefault) e.preventDefault();
    if (!ticketForm.desc.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: ticketForm.name,
          userContact: ticketForm.contact,
          category: ticketForm.category,
          subject: ticketForm.subject,
          description: ticketForm.desc,
        }),
      });
      const data = await res.json();
      if (data.success && data.ticket) {
        setShowModal(false);
        setTicketForm((p) => ({ ...p, desc: "" }));
        setMessages((prev) => [
          ...prev,
          {
            id: `tkt-${Date.now()}`,
            sender: "ai",
            text: `Tiket Bantuan Resmi Berhasil Diterbitkan!\n\nNomor Tiket: #${data.ticket.ticketNumber}\nStatus: Terbuka (Open)\nKategori: ${data.ticket.category}\nPetugas Penanggung Jawab: ${data.ticket.assignedAdminName}\nKontak Pemohon: ${data.ticket.userContact}\n\nTiket Anda telah masuk ke panel kerja Admin CS Service. Petugas kami akan segera menghubungi Anda dalam 5-15 menit.`,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            ticketMeta: {
              ticketNumber: data.ticket.ticketNumber,
              category: data.ticket.category,
              status: data.ticket.status,
              assignedTo: data.ticket.assignedAdminName,
            },
          },
        ]);
      } else {
        alert(data.error || "Gagal membuat tiket.");
      }
    } catch {
      alert("Gagal koneksi saat membuat tiket.");
    } finally {
      setSubmitting(false);
    }
  };

  const ask = (query: string) => {
    const q = query.trim();
    if (!q) return;
    setInput("");
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const hit = MATCH_RULES.find((r) => r.match.test(q));
      let reply = `Terima kasih atas pertanyaan Anda tentang "${q}". Silakan pilih topik di atas atau klik 'CS Manusia' untuk terhubung dengan staf operasional.`;

      if (hit?.isHuman) {
        reply = "Tentu, saya siap menghubungkan Anda dengan CS Manusia. Silakan lengkapi formulir tiket agar Admin CS Service (Anisa Permata) dapat segera menindaklanjuti kendala Anda.";
        openTicketForm(q);
      } else if (hit?.idx !== undefined) {
        reply = FAQ_TOPICS[hit.idx].answer;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: reply.replace(/\*+/g, "").trim(),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 150);
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0099E5] hover:bg-[#0084C7] text-white shadow-md cursor-pointer"
          >
            <div className="relative">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#10B981] border-2 border-white" />
            </div>
            <span className="text-xs font-bold tracking-tight">Customer Service</span>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="fixed bottom-5 right-5 z-50 w-[94vw] sm:w-[460px] h-[600px] max-h-[85vh] bg-white rounded-lg border border-[#E2E8F0] shadow-xl flex flex-col overflow-hidden animate-in fade-in duration-200">
          {/* Header */}
          <div className="bg-[#0099E5] text-white p-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-white" />
              <div>
                <h3 className="text-xs font-bold leading-none">Customer Service RoomaKita</h3>
                <p className="text-[10px] text-white/90 mt-0.5">Online • Siap Membantu 24 Jam</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => openTicketForm()}
                className="flex items-center gap-1 px-2 py-1 rounded bg-white/20 hover:bg-white/30 text-white text-[10px] font-semibold cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>CS Manusia</span>
              </button>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded hover:bg-white/10 text-white/80 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Topics bar */}
          <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-3 py-1.5 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {FAQ_TOPICS.map((t) => (
              <button
                key={t.id}
                onClick={() => ask(t.question)}
                className="px-2 py-0.5 rounded bg-white hover:bg-[#E0F2FE] border border-[#E2E8F0] text-[11px] font-medium text-[#0F172A] whitespace-nowrap cursor-pointer shrink-0"
              >
                {t.title}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 p-3.5 overflow-y-auto flex flex-col gap-3 bg-white">
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-2 text-xs ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                {m.sender === "ai" && <Bot className="w-4 h-4 text-[#0099E5] shrink-0 mt-0.5" />}
                <div
                  className={`max-w-[85%] p-3 rounded-lg text-xs leading-relaxed ${
                    m.sender === "user" ? "bg-[#0099E5] text-white" : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]"
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  {m.ticketMeta && (
                    <div className="mt-2 pt-2 border-t border-[#E2E8F0] flex flex-col gap-1 text-[10px]">
                      <span className="font-semibold text-[#006397]">Penanggung Jawab: {m.ticketMeta.assignedTo}</span>
                      <Link href="/support-tickets" className="inline-flex items-center gap-1 text-[#0099E5] font-bold hover:underline">
                        <Ticket className="w-3 h-3" />
                        <span>Buka Panel Tiket CS Service →</span>
                      </Link>
                    </div>
                  )}
                  <span className={`text-[9px] block text-right mt-1 ${m.sender === "user" ? "text-white/70" : "text-[#94A3B8]"}`}>
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="mt-1 flex flex-col gap-1">
                <span className="text-[10px] text-[#64748B] font-semibold">Pertanyaan populer:</span>
                {QUICK_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => ask(p)}
                    className="p-2 rounded bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] text-left text-[11px] text-[#0F172A] flex justify-between cursor-pointer"
                  >
                    <span className={i === 0 ? "font-bold text-[#0099E5]" : ""}>{p}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick chips & Input */}
          <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] px-3 py-1 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            <button
              onClick={() => openTicketForm()}
              className="px-2 py-0.5 rounded bg-[#0099E5] hover:bg-[#0084C7] text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Headphones className="w-3 h-3" />
              <span>Tiket CS Manusia</span>
            </button>
            {["DP Min 5%", "Booking 6 Bulan", "Komisi 3%", "Pajak PPh 21"].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => ask(chip)}
                className="px-2 py-0.5 rounded bg-white hover:bg-[#E0F2FE] border border-[#CBD5E1] text-[10px] text-[#0F172A] cursor-pointer shrink-0"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="p-2.5 border-t border-[#E2E8F0] flex gap-2 shrink-0">
            <input
              type="text"
              placeholder="Ketik pertanyaan atau 'Hubungkan CS Manusia'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#0099E5]"
            />
            <button type="submit" disabled={!input.trim()} className="p-2 rounded bg-[#0099E5] disabled:opacity-40 text-white cursor-pointer">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Modal Buka Tiket */}
          {showModal && (
            <div className="absolute inset-0 bg-white z-50 flex flex-col">
              <div className="bg-[#0F172A] text-white p-3 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#0099E5]" />
                  <div>
                    <h4 className="text-xs font-bold leading-none">Buka Tiket CS Service Manusia</h4>
                    <p className="text-[10px] text-[#94A3B8] mt-0.5">Penugasan: Anisa Permata (Admin CS Service)</p>
                  </div>
                </div>
                <button onClick={() => setShowModal(false)} className="p-1 rounded text-white/70 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateTicket} className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 p-3.5 overflow-y-auto flex flex-col gap-3">
                  <div className="p-2 rounded bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] text-[#334155] flex gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#0099E5] shrink-0 mt-0.5" />
                    <span>Tiket langsung dialihkan ke <strong>Admin CS Service</strong> (respon 5-15 menit).</span>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#0F172A] block mb-0.5">Nama Pemohon</label>
                    <input
                      type="text"
                      required
                      value={ticketForm.name}
                      onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                      className="w-full text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#0F172A] block mb-0.5">Kontak WhatsApp / Email</label>
                    <input
                      type="text"
                      required
                      value={ticketForm.contact}
                      onChange={(e) => setTicketForm({ ...ticketForm, contact: e.target.value })}
                      className="w-full text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#0F172A] block mb-0.5">Kategori</label>
                    <select
                      value={ticketForm.category}
                      onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                      className="w-full text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[#0F172A]"
                    >
                      <option>Booking & Hak Tahan</option>
                      <option>KPR & Uang Muka</option>
                      <option>Komisi & Wallet</option>
                      <option>Legalitas & Sertifikat</option>
                      <option>Lainnya</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#0F172A] block mb-0.5">Uraian Kendala</label>
                    <textarea
                      required
                      rows={3}
                      value={ticketForm.desc}
                      onChange={(e) => setTicketForm({ ...ticketForm, desc: e.target.value })}
                      className="w-full text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded p-2 text-[#0F172A] resize-none"
                      placeholder="Jelaskan kendala Anda..."
                    />
                  </div>
                </div>

                <div className="p-3 border-t border-[#E2E8F0] bg-white flex justify-end gap-2 shrink-0">
                  <button type="button" onClick={() => setShowModal(false)} className="px-3 py-1.5 rounded border border-[#E2E8F0] text-xs font-semibold text-[#64748B] cursor-pointer">
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-1.5 rounded bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Ticket className="w-3.5 h-3.5" />}
                    <span>Kirim Tiket ke CS Service</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </>
  );
}
