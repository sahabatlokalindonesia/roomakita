"use client";

import React, { useState } from "react";
import { formatRupiah } from "@/lib/format";
import { Calculator, ShieldCheck, Info } from "lucide-react";

interface KprCalculatorProps {
  propertyPrice: number;
}

export function KprCalculator({ propertyPrice }: KprCalculatorProps) {
  // DP cannot be 0, minimum strictly 5%
  const [dpPercent, setDpPercent] = useState<number>(10);
  const [tenorYears, setTenorYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(5.5);

  const handleDpChange = (val: number) => {
    // Enforce strict minimum 5%
    const safeVal = Math.max(5, Math.min(80, val));
    setDpPercent(safeVal);
  };

  const handleTenorChange = (val: number) => {
    const safeVal = Math.max(1, Math.min(30, val));
    setTenorYears(safeVal);
  };

  const downPayment = (propertyPrice * dpPercent) / 100;
  const loanAmount = propertyPrice - downPayment;
  const totalMonths = tenorYears * 12;
  const monthlyRate = interestRate / 100 / 12;

  // Monthly annuity formula
  const monthlyInstallment =
    loanAmount > 0 && monthlyRate > 0
      ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : 0;

  const totalPayment = monthlyInstallment * totalMonths;
  const totalInterest = totalPayment - loanAmount;
  const minIncome = monthlyInstallment * 3;

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6 shadow-xs flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[#0099E5] text-white flex items-center justify-center font-bold">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">
              Kalkulator Simulasi KPR Mandiri / BCA
            </h3>
            <p className="text-xs text-[#64748B]">
              Simulasi interaktif dengan suku bunga tetap perbankan rekanan Saloka Group.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> Promo 5.5% Fixed
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {/* DP Slider Section */}
        <div className="flex flex-col gap-2 bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <span>Uang Muka (DP)</span>
              <span className="text-[11px] font-medium text-[#64748B]">(Min. 5%)</span>
            </label>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-xs font-bold text-[#0099E5] num-tabular">
                {dpPercent}%
              </span>
              <span className="text-xs font-extrabold text-[#0F172A] num-tabular">
                {formatRupiah(downPayment)}
              </span>
            </div>
          </div>

          {/* Interactive Range Slider */}
          <div className="flex flex-col gap-1.5 pt-1">
            <input
              type="range"
              min={5}
              max={60}
              step={1}
              value={dpPercent}
              onChange={(e) => handleDpChange(parseInt(e.target.value) || 5)}
              className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0099E5]"
            />
            <div className="flex justify-between text-[10px] text-[#64748B] num-tabular">
              <span>5% (Minimum)</span>
              <span>20%</span>
              <span>40%</span>
              <span>60%</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-1.5 pt-1">
            {[5, 10, 15, 20, 30, 50].map((dp) => (
              <button
                key={dp}
                type="button"
                onClick={() => handleDpChange(dp)}
                className={`flex-1 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer num-tabular ${
                  dpPercent === dp
                    ? "bg-[#0099E5] text-white border-[#0099E5] shadow-xs"
                    : "bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#F1F5F9]"
                }`}
              >
                {dp === 5 ? "5% (Min)" : `${dp}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Tenor Slider Section */}
        <div className="flex flex-col gap-2 bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0F172A]">
              Jangka Waktu (Tenor Pinjaman)
            </label>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-xs font-bold text-[#0099E5] num-tabular">
                {tenorYears} Tahun
              </span>
              <span className="text-xs text-[#64748B] num-tabular">
                ({totalMonths} Bulan)
              </span>
            </div>
          </div>

          {/* Interactive Range Slider */}
          <div className="flex flex-col gap-1.5 pt-1">
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={tenorYears}
              onChange={(e) => handleTenorChange(parseInt(e.target.value) || 1)}
              className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0099E5]"
            />
            <div className="flex justify-between text-[10px] text-[#64748B] num-tabular">
              <span>1 Thn</span>
              <span>10 Thn</span>
              <span>20 Thn</span>
              <span>30 Thn</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-1.5 pt-1">
            {[5, 10, 15, 20, 25, 30].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => handleTenorChange(yr)}
                className={`flex-1 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer num-tabular ${
                  tenorYears === yr
                    ? "bg-[#0099E5] text-white border-[#0099E5] shadow-xs"
                    : "bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#F1F5F9]"
                }`}
              >
                {yr} Thn
              </button>
            ))}
          </div>
        </div>

        {/* Interest Rate & Loan Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#0F172A]">
              Suku Bunga KPR Fixed (% p.a.)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step={0.1}
                min={1}
                max={20}
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value) || 1)}
                className="w-full text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2 focus:outline-none focus:border-[#0099E5] num-tabular"
              />
              <span className="text-xs text-[#64748B] whitespace-nowrap">Efektif / Fixed</span>
            </div>
          </div>

          <div className="flex flex-col gap-1 justify-center bg-[#F8FAFC] px-3.5 py-2 rounded-md border border-[#E2E8F0]">
            <span className="text-[10px] text-[#64748B] uppercase font-semibold">
              Pokok Pinjaman (Plafon KPR)
            </span>
            <span className="text-sm font-extrabold text-[#0F172A] num-tabular">
              {formatRupiah(loanAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Result Display Box */}
      <div className="p-4 rounded-lg bg-[#E0F2FE]/40 border border-[#BAE6FD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold text-[#006397] uppercase tracking-tight block">
            Estimasi Angsuran Bulanan
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#006397] tracking-tight num-tabular mt-0.5">
            {formatRupiah(monthlyInstallment)}
            <span className="text-xs font-normal text-[#64748B] ml-1.5">/ bulan</span>
          </div>
        </div>

        <div className="text-left sm:text-right sm:border-l sm:border-[#BAE6FD] sm:pl-6">
          <span className="text-xs text-[#64748B] block">
            Saran Minimal Penghasilan Bersih (3x Cicilan)
          </span>
          <span className="text-sm font-bold text-[#0F172A] num-tabular mt-0.5 block">
            {formatRupiah(minIncome)} / bulan
          </span>
        </div>
      </div>
    </div>
  );
}
