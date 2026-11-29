"use client";

import React, { useState } from "react";
import { DemoWalletLedger } from "@/lib/data";
import { formatRupiah, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Download, ArrowUpRight, ArrowDownLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

interface LedgerTableProps {
  entries: DemoWalletLedger[];
  userNpwp?: string | null;
  onNewEntryAdded?: (entry: DemoWalletLedger) => void;
}

export function LedgerTable({
  entries: initialEntries,
  userNpwp,
}: LedgerTableProps) {
  const [filter, setFilter] = useState<"ALL" | "CREDIT" | "DEBIT" | "TAX">("ALL");
  const [entries] = useState<DemoWalletLedger[]>(initialEntries);

  const filteredEntries = entries.filter((e) => {
    if (filter === "CREDIT") return e.type === "CREDIT";
    if (filter === "DEBIT") return e.type === "DEBIT";
    if (filter === "TAX") return e.taxDeduction > 0;
    return true;
  });

  const exportCsv = () => {
    const headers = "ID,Tanggal,Deskripsi,Referensi,Tipe,Bruto,PPh21,Netto,Status\n";
    const rows = filteredEntries
      .map(
        (e) =>
          `"${e.id}","${e.createdAt}","${e.description}","${e.referenceUnit || ""}","${e.type}",${e.amountGross},${e.taxDeduction},${e.amountNet},"${e.isVested ? "Vested" : "Escrow"}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roomakita-ledger-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-xs flex flex-col">
      {/* Table Top Header */}
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">
              Buku Besar & Mutasi Rekening Dompet
            </h3>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0]">
              Append-Only Audit
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-0.5">
            Log mutasi komisi, penarikan, dan pemotongan PPh 21 (2.5% NPWP) bersifat permanen.
          </p>
        </div>

        <button
          onClick={exportCsv}
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#64748B]" />
          Unduh CSV
        </button>
      </div>

      {/* Filter Tabs (Sharp 6px buttons) */}
      <div className="px-5 py-2.5 border-b border-[#E2E8F0] flex items-center gap-1.5 overflow-x-auto bg-[#F8FAFC]">
        <button
          onClick={() => setFilter("ALL")}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer",
            filter === "ALL"
              ? "bg-white text-[#0F172A] font-semibold border border-[#E2E8F0] shadow-2xs"
              : "text-[#64748B] hover:text-[#0F172A]"
          )}
        >
          Semua ({entries.length})
        </button>
        <button
          onClick={() => setFilter("CREDIT")}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer",
            filter === "CREDIT"
              ? "bg-white text-[#0F172A] font-semibold border border-[#E2E8F0] shadow-2xs"
              : "text-[#64748B] hover:text-[#0F172A]"
          )}
        >
          Komisi Masuk
        </button>
        <button
          onClick={() => setFilter("DEBIT")}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer",
            filter === "DEBIT"
              ? "bg-white text-[#0F172A] font-semibold border border-[#E2E8F0] shadow-2xs"
              : "text-[#64748B] hover:text-[#0F172A]"
          )}
        >
          Penarikan Dana
        </button>
        <button
          onClick={() => setFilter("TAX")}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer",
            filter === "TAX"
              ? "bg-white text-[#0F172A] font-semibold border border-[#E2E8F0] shadow-2xs"
              : "text-[#64748B] hover:text-[#0F172A]"
          )}
        >
          Potongan PPh 21
        </button>
      </div>

      {/* Full-width tabular layout */}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F8FAFC] text-[#475569] uppercase font-semibold text-[11px] border-b border-[#E2E8F0]">
              <th className="py-2.5 px-4">Tanggal & Waktu</th>
              <th className="py-2.5 px-4">Uraian / Sumber Transaksi</th>
              <th className="py-2.5 px-4">Referensi Unit</th>
              <th className="py-2.5 px-4">Tipe</th>
              <th className="py-2.5 px-4 text-right">PPh 21 ({userNpwp ? "2.5%" : "3.0%"})</th>
              <th className="py-2.5 px-4 text-right">Nominal Bersih</th>
              <th className="py-2.5 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filteredEntries.map((row) => {
              const isCredit = row.type === "CREDIT";
              return (
                <tr key={row.id} className="hover:bg-[#F8FAFC]/70 transition-colors">
                  <td className="py-3 px-4 text-[#0F172A] whitespace-nowrap">
                    <span className="font-medium block">{formatDateTime(row.createdAt).split("•")[0]}</span>
                    <span className="text-[11px] text-[#94A3B8] num-tabular">
                      {formatDateTime(row.createdAt).split("•")[1] || ""}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#0F172A] block">{row.description}</span>
                    <span className="text-[11px] text-[#64748B]">Audit Ref: {row.id}</span>
                  </td>
                  <td className="py-3 px-4 text-[#64748B] whitespace-nowrap">
                    {row.referenceUnit || "-"}
                  </td>
                  <td className="py-3 px-4">
                    {isCredit ? (
                      <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px]">
                        <ArrowUpRight className="w-3 h-3 text-emerald-600" /> + Kredit
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-800 font-semibold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[11px]">
                        <ArrowDownLeft className="w-3 h-3 text-slate-600" /> - Debit
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right text-rose-600 num-tabular font-medium">
                    {row.taxDeduction > 0 ? `-${formatRupiah(row.taxDeduction)}` : "Rp 0"}
                  </td>
                  <td
                    className={cn(
                      "py-3 px-4 text-right num-tabular font-bold whitespace-nowrap",
                      isCredit ? "text-emerald-700" : "text-[#0F172A]"
                    )}
                  >
                    {isCredit ? `+${formatRupiah(row.amountNet)}` : `-${formatRupiah(row.amountNet)}`}
                  </td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    {row.isVested ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-medium border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Vested
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200">
                        <ShieldCheck className="w-3 h-3 text-amber-600" />
                        Escrow
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
