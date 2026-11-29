"use client";

import React, { useState } from "react";
import { calculateCommissionSplit, REFERRAL_TIER_WEIGHTS } from "@/lib/commission";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Layers, UserCheck } from "lucide-react";

export function ReferralTreeVisualizer() {
  const [simulationPrice, setSimulationPrice] = useState<number>(500000000);

  const mockUplines = [
    { id: "usr-sayyid", fullName: "Mochammad Sayyid (Anda)", role: "USER" as const, npwp: "92.819.340.1-412.000" },
    { id: "usr-budi", fullName: "Budi Santoso (Mitra)", role: "USER" as const, npwp: "71.987.654.3-123.000" },
    { id: "usr-dina", fullName: "Dina Safitri (Mitra)", role: "USER" as const, npwp: "62.345.678.9-234.000" },
    { id: "usr-reza", fullName: "Reza Rahardian", role: "USER" as const, npwp: null },
    { id: "usr-anisa", fullName: "Anisa Permata", role: "USER" as const, npwp: "51.123.456.7-890.000" },
  ];

  const calc = calculateCommissionSplit(simulationPrice, mockUplines);

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-xs flex flex-col gap-5">
      {/* Header and Price Simulator */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-[#E2E8F0] gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#006397] uppercase tracking-tight bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]">
              <Layers className="w-3 h-3" />
              Silsilah Komisi 5-Level
            </span>
          </div>
          <h2 className="text-base font-bold text-[#0F172A] mt-1 tracking-tight">
            Distribusi Komisi Properti Jaringan Referral
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Komisi 3%: 1% Platform Fee & 2% Pool dialokasikan bertingkat hingga 5 generasi upline.
          </p>
        </div>

        {/* Input */}
        <div className="flex items-center gap-3 bg-[#F8FAFC] p-2.5 rounded-md border border-[#E2E8F0]">
          <div className="flex flex-col">
            <label className="text-[10px] font-semibold text-[#64748B] uppercase">
              Nilai Properti
            </label>
            <input
              type="number"
              step={25000000}
              value={simulationPrice}
              onChange={(e) => setSimulationPrice(Number(e.target.value) || 0)}
              className="text-xs font-bold text-[#0F172A] bg-white border border-[#E2E8F0] rounded px-2.5 py-1 w-40 focus:outline-none focus:border-[#0099E5] num-tabular"
            />
          </div>
          <div className="text-right border-l border-[#E2E8F0] pl-3">
            <span className="text-[10px] font-semibold text-[#64748B] uppercase block">Pool 2%</span>
            <span className="text-xs font-bold text-[#0099E5] num-tabular">
              {formatRupiah(calc.referralPoolGross)}
            </span>
          </div>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="text-[11px] text-[#64748B] block">Total Komisi 3%</span>
          <span className="text-sm font-bold text-[#0F172A] num-tabular">
            {formatRupiah(calc.totalCommissionGross)}
          </span>
        </div>
        <div className="p-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="text-[11px] text-[#006397] block">Platform Fee (1%)</span>
          <span className="text-sm font-bold text-[#006397] num-tabular">
            {formatRupiah(calc.platformGross)}
          </span>
        </div>
        <div className="p-3 rounded-md bg-emerald-50/60 border border-emerald-200">
          <span className="text-[11px] text-emerald-800 block">Jaringan 5-Level Pool (2%)</span>
          <span className="text-sm font-bold text-emerald-800 num-tabular">
            {formatRupiah(calc.referralPoolGross)}
          </span>
        </div>
      </div>

      {/* High-Density Linear-Style Tier List */}
      <div className="flex flex-col gap-2">
        {calc.levels.map((lvl) => {
          const isL1 = lvl.level === 1;
          return (
            <div
              key={lvl.level}
              className={cn(
                "p-3 rounded-md border flex flex-col gap-2.5 transition-colors",
                isL1
                  ? "bg-[#F8FAFC] border-[#0099E5]/40"
                  : "bg-white border-[#E2E8F0] hover:bg-[#F8FAFC]"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded flex items-center justify-center font-bold text-xs shrink-0",
                      isL1 ? "bg-[#0099E5] text-white" : "bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0]"
                    )}
                  >
                    L{lvl.level}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">
                        Level {lvl.level} {isL1 && "(Direct Upline)"}
                      </span>
                      <span className="px-1.5 py-0.2 text-[10px] font-semibold rounded bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                        {lvl.percentageOfPool}% Pool ({lvl.effectivePercentageOfPrice}%)
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                      <span>{lvl.uplineMember?.fullName || "Unallocated"}</span>
                      <span>•</span>
                      <span>{lvl.uplineMember?.npwp ? "PPh 2.5%" : "PPh 3.0%"}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="text-right">
                    <span className="text-[10px] text-[#64748B] block">Bruto</span>
                    <span className="text-xs font-medium text-[#0F172A] num-tabular">
                      {formatRupiah(lvl.amountGross)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-rose-600 block">PPh 21</span>
                    <span className="text-xs font-medium text-rose-600 num-tabular">
                      -{formatRupiah(lvl.taxDeduction)}
                    </span>
                  </div>
                  <div className="text-right min-w-[100px] bg-white px-2.5 py-1 rounded border border-[#E2E8F0]">
                    <span className="text-[10px] text-emerald-800 font-semibold block">
                      Netto
                    </span>
                    <span className="text-xs font-bold text-emerald-800 num-tabular">
                      {formatRupiah(lvl.amountNet)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean percentage allocation bar */}
              <div className="w-full bg-[#E2E8F0] h-1 rounded-full overflow-hidden">
                <div
                  className="bg-[#0099E5] h-full"
                  style={{ width: `${lvl.percentageOfPool}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
