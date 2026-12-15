export interface ScratchCard {
  _id: string;
  bookingId: string;
  paymentId?: string;
  paidAmount: number;
  rewardCoins: number;
  status: "available" | "claimed";
  scratchedAt?: string | null;
  claimedAt?: string | null;
  createdAt?: string;
}

export interface Wallet {
  coins: number;
  totalEarned: number;
  totalRedeemed?: number;
}

export interface ScratchCardResponse {
  success: boolean;
  message: string;
  scratchCards: ScratchCard[];
  wallet: Wallet;
}

export interface ClaimScratchCardResponse {
  success: boolean;
  message: string;
  rewardCoins: number;
  wallet: Wallet;
}

export interface ScratchCardState {
  scratchCards: ScratchCard[];
  wallet: Wallet;
  selectedScratchCardId: string | null;
  reviewBookingId: string | null;
  isRevealed: boolean;
  isClaimed: boolean;
  isLoading: boolean;
  isClaiming: boolean;
  isError: string | null;
  isSuccess: boolean;
}

export interface ApiError {
  message: string;
}
