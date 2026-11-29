/**
 * RoomaKita.id - Referral Engine & 5-Level Commission Service
 * Berdasarkan Spesifikasi Arsitektur Sistem & Proses Bisnis RoomaKita.id
 *
 * Ringkasan Aturan:
 * 1. Komisi Registrasi Member:
 *    - Maks. total Rp 200.000 untuk 5 level:
 *      L1 = Rp 100.000 (maks. 10 trigger)
 *      L2 = Rp 50.000 (maks. 100 trigger)
 *      L3 = Rp 25.000 (maks. 1.000 trigger)
 *      L4 = Rp 15.000 (maks. 10.000 trigger)
 *      L5 = Rp 10.000 (maks. 100.000 trigger)
 * 2. Komisi Upgrade Lisensi Agency (Rp 700.000):
 *    - Rp 300.000 (42.9%) dibagikan ke 5 level upline:
 *      L1 = Rp 150.000, L2 = Rp 75.000, L3 = Rp 37.500, L4 = Rp 22.500, L5 = Rp 15.000
 *    - Rp 400.000 menjadi pendapatan platform RoomaKita.
 * 3. Komisi Transaksi Penjualan Properti (3% di Tahap 7 AJB):
 *    - 1% Kas platform RoomaKita (pendapatan dasar)
 *    - 2% Dibagikan ke 5 level upline:
 *      L1 = 1.00% (50.0% dari pool)
 *      L2 = 0.50% (25.0% dari pool)
 *      L3 = 0.25% (12.5% dari pool)
 *      L4 = 0.15% (7.5% dari pool)
 *      L5 = 0.10% (5.0% dari pool)
 *    - Aturan Kualifikasi Rank: Member biasa hanya berhak menerima L1.
 *      Hak L2-L5 hanya untuk akun yang berstatus AGENCY.
 *      Jika upline L2-L5 masih berstatus Member biasa atau kosong,
 *      jatah komisi tersebut dialihkan ke pendapatan platform (breakaway / platform earnings),
 *      BUKAN diteruskan / roll-up ke level atasnya.
 * 4. Pemotongan Pajak PPh 21 CoreTax:
 *    - Tarif PPh 21 Pasal 17 atas 50% penghasilan bruto (efektif 2.5% dengan NPWP, 3.0% tanpa NPWP).
 */

export interface UplineMember {
  id: string;
  fullName: string;
  role: "USER" | "ADMIN";
  salokaId?: string;
  npwp?: string | null;
}

export interface LevelCommissionDetail {
  level: number;
  percentageOfPool: number; // e.g. 50%
  effectivePercentageOfPrice: number; // e.g. 1.0%
  amountGross: number;
  uplineMember: UplineMember | null;
  isQualified: boolean;
  qualificationNote: string;
  taxRate: number; // 0.025 with NPWP or 0.03 without NPWP
  taxDeduction: number;
  amountNet: number;
  divertedToPlatform: number;
}

export interface CommissionCalculationResult {
  propertyPrice: number;
  totalCommissionGross: number; // 3%
  platformGross: number; // 1% (alias to basePlatformGross)
  basePlatformGross: number; // 1%
  referralPoolGross: number; // 2%
  levels: LevelCommissionDetail[];
  totalAllocatedToUplinesNet: number;
  totalAllocatedToUplinesGross: number;
  totalDivertedToPlatform: number;
  totalPlatformEarnings: number; // 1% + diverted from empty/unqualified levels
  unallocatedPool: number; // alias to totalDivertedToPlatform
}

export const REFERRAL_TIER_WEIGHTS = [
  { level: 1, poolWeight: 0.50, effectiveRate: 0.0100 }, // 1.00% (50% of 2% pool)
  { level: 2, poolWeight: 0.25, effectiveRate: 0.0050 }, // 0.50% (25% of 2% pool)
  { level: 3, poolWeight: 0.125, effectiveRate: 0.0025 }, // 0.25% (12.5% of 2% pool)
  { level: 4, poolWeight: 0.075, effectiveRate: 0.0015 }, // 0.15% (7.5% of 2% pool)
  { level: 5, poolWeight: 0.050, effectiveRate: 0.0010 }, // 0.10% (5.0% of 2% pool)
];

/**
 * Kalkulasi Komisi Transaksi Penjualan Properti
 * Dipicu saat transaksi mencapai Tahap 7 (AJB Notaris & Pelunasan Pajak)
 */
export function calculateCommissionSplit(
  propertyPrice: number,
  uplines: (UplineMember | null)[] = []
): CommissionCalculationResult {
  const price = Math.max(0, propertyPrice);
  const totalCommissionGross = price * 0.03;
  const basePlatformGross = price * 0.01;
  const referralPoolGross = price * 0.02;

  let totalAllocatedToUplinesGross = 0;
  let totalAllocatedToUplinesNet = 0;
  let totalDivertedToPlatform = 0;

  const levels: LevelCommissionDetail[] = REFERRAL_TIER_WEIGHTS.map((tier, index) => {
    const upline = uplines[index] || null;
    const amountGross = referralPoolGross * tier.poolWeight;

    // Kualifikasi Rank:
    // L1: Member dan Agency berhak menerima.
    // L2-L5: Hanya akun berstatus AGENCY yang berhak menerima.
    let isQualified = false;
    let qualificationNote = "";

    if (!upline) {
      isQualified = false;
      qualificationNote = "Upline level ini kosong. Komisi dialihkan ke platform.";
    } else if (tier.level === 1) {
      isQualified = true;
      qualificationNote = "Memenuhi kualifikasi direct referral (L1).";
    } else {
      // Level 2 to 5
      const isAgencyRank = upline.role === "USER" || upline.role === "ADMIN";

      if (isAgencyRank) {
        isQualified = true;
        qualificationNote = "Memenuhi kualifikasi lisensi Agency (L2-L5).";
      } else {
        isQualified = false;
        qualificationNote = "Upline masih berstatus Member biasa (wajib lisensi Agency untuk L2-L5). Jatah dialihkan ke pendapatan platform.";
      }
    }

    if (isQualified && upline) {
      // PPh 21: 2.5% jika NPWP valid, 3.0% jika tanpa NPWP
      const hasValidNpwp = Boolean(upline.npwp && upline.npwp.trim().length >= 15);
      const taxRate = hasValidNpwp ? 0.025 : 0.030;
      const taxDeduction = amountGross * taxRate;
      const amountNet = amountGross - taxDeduction;

      totalAllocatedToUplinesGross += amountGross;
      totalAllocatedToUplinesNet += amountNet;

      return {
        level: tier.level,
        percentageOfPool: tier.poolWeight * 100,
        effectivePercentageOfPrice: tier.effectiveRate * 100,
        amountGross,
        uplineMember: upline,
        isQualified: true,
        qualificationNote,
        taxRate,
        taxDeduction,
        amountNet,
        divertedToPlatform: 0,
      };
    } else {
      totalDivertedToPlatform += amountGross;

      return {
        level: tier.level,
        percentageOfPool: tier.poolWeight * 100,
        effectivePercentageOfPrice: tier.effectiveRate * 100,
        amountGross,
        uplineMember: upline,
        isQualified: false,
        qualificationNote,
        taxRate: 0,
        taxDeduction: 0,
        amountNet: 0,
        divertedToPlatform: amountGross,
      };
    }
  });

  const totalPlatformEarnings = basePlatformGross + totalDivertedToPlatform;

  return {
    propertyPrice: price,
    totalCommissionGross,
    platformGross: basePlatformGross,
    basePlatformGross,
    referralPoolGross,
    levels,
    totalAllocatedToUplinesNet,
    totalAllocatedToUplinesGross,
    totalDivertedToPlatform,
    totalPlatformEarnings,
    unallocatedPool: totalDivertedToPlatform,
  };
}

/**
 * Kalkulasi Komisi Referral Pendaftaran Member
 * Biaya Masuk: Rp 300.000 (atau 200 Koin Saloka @ Rp 1.500)
 * Maks. total komisi Rp 200.000 dibagikan ke 5 level upline:
 */
export const REGISTRATION_TIER_PAYOUTS = [
  { level: 1, amount: 100_000, maxTriggers: 10 },
  { level: 2, amount: 50_000, maxTriggers: 100 },
  { level: 3, amount: 25_000, maxTriggers: 1_000 },
  { level: 4, amount: 15_000, maxTriggers: 10_000 },
  { level: 5, amount: 10_000, maxTriggers: 100_000 },
];

export function calculateRegistrationCommission(uplines: (UplineMember | null)[] = []) {
  let totalDistributed = 0;
  const details = REGISTRATION_TIER_PAYOUTS.map((tier, idx) => {
    const upline = uplines[idx] || null;
    const amountGross = upline ? tier.amount : 0;
    if (upline) totalDistributed += amountGross;

    const hasNpwp = Boolean(upline?.npwp && upline.npwp.trim().length >= 15);
    const taxRate = hasNpwp ? 0.025 : 0.030;
    const taxDeduction = amountGross * taxRate;
    const amountNet = amountGross - taxDeduction;

    return {
      level: tier.level,
      amountGross,
      maxTriggers: tier.maxTriggers,
      upline,
      taxRate,
      taxDeduction,
      amountNet,
    };
  });

  return {
    registrationFee: 300_000,
    walletInitialBalanceGranted: 300_000,
    maxCommissionPool: 200_000,
    totalDistributed,
    details,
  };
}

/**
 * Kalkulasi Komisi Upgrade Lisensi Agency
 * Biaya: Rp 700.000 via payment gateway
 * Alokasi: Rp 300.000 dibagikan ke 5 upline, Rp 400.000 pendapatan perusahaan
 */
export const UPGRADE_AGENCY_TIER_PAYOUTS = [
  { level: 1, amount: 150_000 },
  { level: 2, amount: 75_000 },
  { level: 3, amount: 37_500 },
  { level: 4, amount: 22_500 },
  { level: 5, amount: 15_000 },
];

export function calculateAgencyUpgradeCommission(uplines: (UplineMember | null)[] = []) {
  let totalToUplines = 0;
  const companyRevenue = 400_000;

  const details = UPGRADE_AGENCY_TIER_PAYOUTS.map((tier, idx) => {
    const upline = uplines[idx] || null;
    const amountGross = upline ? tier.amount : 0;
    if (upline) totalToUplines += amountGross;

    const hasNpwp = Boolean(upline?.npwp && upline.npwp.trim().length >= 15);
    const taxRate = hasNpwp ? 0.025 : 0.030;
    const taxDeduction = amountGross * taxRate;
    const amountNet = amountGross - taxDeduction;

    return {
      level: tier.level,
      amountGross,
      upline,
      taxRate,
      taxDeduction,
      amountNet,
    };
  });

  return {
    upgradeFee: 700_000,
    referralShareGross: 300_000,
    companyRevenue,
    totalToUplines,
    details,
  };
}
