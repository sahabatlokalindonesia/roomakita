/**
 * RoomaKita.id - Four-Eyes Principle Approval Engine
 * 
 * Rules:
 * - High-value payout (PAYOUT_APPROVAL) & Step 7 Legal stage update (AJB_SIGNOFF)
 *   require dual authorization from two distinct administrators (Maker & Checker).
 * - makerId !== checkerId is strictly enforced.
 */

export type ApprovalActionType = "PAYOUT_APPROVAL" | "AJB_SIGNOFF" | "PROPERTY_CERTIFICATE_VERIFY";

export interface FourEyesValidationRequest {
  transactionId: string;
  actionType: ApprovalActionType;
  makerId: string;
  checkerId?: string | null;
  amount?: number;
}

export interface FourEyesValidationResult {
  isValid: boolean;
  isComplete: boolean;
  status: "PENDING_CHECKER" | "APPROVED" | "REJECTED";
  errorMessage?: string;
}

export function validateFourEyesSignoff(
  makerId: string,
  checkerId?: string | null
): FourEyesValidationResult {
  if (!makerId || makerId.trim() === "") {
    return {
      isValid: false,
      isComplete: false,
      status: "REJECTED",
      errorMessage: "Maker ID (inisiator approval) wajib disertakan.",
    };
  }

  if (!checkerId || checkerId.trim() === "") {
    return {
      isValid: true,
      isComplete: false,
      status: "PENDING_CHECKER",
      errorMessage: "Menunggu verifikasi dan tanda tangan Checker (Second Pair of Eyes).",
    };
  }

  if (makerId === checkerId) {
    return {
      isValid: false,
      isComplete: false,
      status: "REJECTED",
      errorMessage: "Pelanggaran Prinsip Four-Eyes: Checker tidak boleh orang yang sama dengan Maker.",
    };
  }

  return {
    isValid: true,
    isComplete: true,
    status: "APPROVED",
  };
}
