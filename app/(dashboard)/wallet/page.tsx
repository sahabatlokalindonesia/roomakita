"use client";

import React, { useState } from "react";
import { LedgerTable } from "@/components/modules/LedgerTable";
import { INITIAL_USERS, INITIAL_LEDGER_ENTRIES } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import {
  Wallet,
  ArrowDownToLine,
  CheckCircle2,
} from "lucide-react";

export default function WalletPage() {
  const user = INITIAL_USERS[0];
  const [withdrawAmount, setWithdrawAmount] = useState<string>("5000000");
  const [withdrawSuccess, setWithdrawSuccess] = useState<string | null>(null);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      setWithdrawSuccess(
        `Permintaan penarikan ${formatRupiah(Number(withdrawAmount))} ke Rekening BCA •••• 8291 berhasil diajukan!`
      );
    }, 600);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Header */}
      <div className="flex flex-col gap-1 pb-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#F8FAFC] text-[#006397] border border-[#E2E8F0]">
            Mutasi & Pajak
          </span>
          <span className="text-xs text-[#64748B]">Buku Besar & CoreTax</span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] tracking-tight">
          Dompet Komisi & Rekap Buku Besar Pajak PPh 21
        </h1>
        <p className="text-xs text-[#64748B]">
          Semua mutasi komisi properti dan pemotongan pajak tercatat secara append-only dan tidak dapat diubah (immutable).
        </p>
      </div>

      {/* 3 Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#64748B] font-medium">Saldo Dompet Dapat Ditarik</span>
            <div className="text-2xl font-bold text-[#0F172A] mt-1 num-tabular tracking-tight">
              {formatRupiah(user.walletBalance)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              100% Vested
            </span>
            <span className="text-[#64748B] text-[11px]">BCA •••• 8291</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#64748B] font-medium">Komisi Tertahan (Escrow)</span>
            <div className="text-2xl font-bold text-[#F59E0B] mt-1 num-tabular tracking-tight">
              {formatRupiah(user.pendingEscrow)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] text-xs text-[#64748B]">
            Cair otomatis saat AJB & BAST tuntas (Step 7-8)
          </div>
        </div>

        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#64748B] font-medium">Tarif PPh 21 Terverifikasi</span>
            <div className="text-2xl font-bold text-[#006397] mt-1 num-tabular tracking-tight">
              2.5%
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] text-xs text-emerald-700 font-medium">
            NPWP: {user.npwp} (CoreTax Synced)
          </div>
        </div>
      </div>

      {/* Withdrawal Form Box */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-3.5">
        <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">
          Tarik Saldo Komisi ke Rekening Terdaftar
        </h3>

        {withdrawSuccess && (
          <div className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {withdrawSuccess}
          </div>
        )}

        <form onSubmit={handleWithdraw} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#0F172A]">
              Nominal Penarikan (Rp)
            </label>
            <input
              type="number"
              step={500000}
              max={user.walletBalance}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2 text-[#0F172A] font-bold focus:outline-none focus:border-[#0099E5] num-tabular"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#0F172A]">
              Rekening Bank Tujuan
            </label>
            <input
              type="text"
              readOnly
              value="Bank Central Asia (BCA) - 8291002931"
              className="text-xs bg-[#F1F5F9] border border-[#E2E8F0] rounded-md px-3 py-2 text-[#64748B]"
            />
          </div>

          <button
            type="submit"
            disabled={isWithdrawing}
            className="py-2 px-5 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            {isWithdrawing ? "Memproses..." : "Ajukan Penarikan Dana"}
          </button>
        </form>
      </div>

      {/* Append-Only Ledger Table Module */}
      <LedgerTable
        entries={INITIAL_LEDGER_ENTRIES}
        userNpwp={user.npwp}
      />
    </div>
  );
}
