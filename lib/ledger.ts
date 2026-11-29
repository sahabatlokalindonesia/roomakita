/**
 * RoomaKita.id - Append-Only Ledger & PPh21 Tax Withholding Service
 * 
 * Rules:
 * - Every financial mutation writes to WalletLedger (Append-Only)
 * - PPh 21: 2.5% for users with valid NPWP, 3.0% without NPWP
 * - Net balance is automatically credited/debited upon vesting
 */

export interface CreateLedgerParams {
  userId: string;
  type: "CREDIT" | "DEBIT";
  amountGross: number;
  description: string;
  hasNpwp?: boolean;
  npwp?: string | null;
  isVested?: boolean;
}

export interface LedgerCalculation {
  taxRate: number;
  taxDeduction: number;
  amountNet: number;
}

export function computePPh21(amountGross: number, hasValidNpwp: boolean): LedgerCalculation {
  const gross = Math.max(0, amountGross);
  const taxRate = hasValidNpwp ? 0.025 : 0.030; // 2.5% vs 3.0%
  const taxDeduction = gross * taxRate;
  const amountNet = gross - taxDeduction;

  return {
    taxRate,
    taxDeduction,
    amountNet,
  };
}

export function formatPPh21RateLabel(hasValidNpwp: boolean): string {
  return hasValidNpwp ? "2.5% (NPWP Terverifikasi)" : "3.0% (Non-NPWP / Standard)";
}
