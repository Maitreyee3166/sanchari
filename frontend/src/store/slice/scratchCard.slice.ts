import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  getMyScratchCards,
  claimScratchCard,
  getMyWallet,
} from "../../api/api-function/scratchCard.function";

// Types
interface ScratchCard {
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

interface Wallet {
  coins: number;
  totalEarned: number;
  totalRedeemed?: number;
}

interface ScratchCardResponse {
  success: boolean;
  message: string;
  scratchCards: ScratchCard[];
  wallet: Wallet;
}

interface ClaimScratchCardResponse {
  success: boolean;
  message: string;
  rewardCoins: number;
  wallet: Wallet;
}

interface ScratchCardState {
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

interface ApiError {
  message: string;
}

const initialState: ScratchCardState = {
  scratchCards: [],
  wallet: {
    coins: 0,
    totalEarned: 0,
    totalRedeemed: 0,
  },
  isLoading: false,
  isClaiming: false,
  isError: null,
  isSuccess: false,
  selectedScratchCardId: null,
  isRevealed: false,
isClaimed: false,
reviewBookingId: null,
};

// 1. Get passenger scratch cards
export const getMyScratchCardsThunk = createAsyncThunk<
  ScratchCardResponse,
  void,
  { rejectValue: ApiError }
>("scratchCard/getMyScratchCards", async (_, { rejectWithValue }) => {
  try {
    return await getMyScratchCards();
  } catch (error: any) {
    return rejectWithValue({
      message: error.message || "Unable to fetch scratch cards.",
    });
  }
});

// 2. Claim scratch card
export const claimScratchCardThunk = createAsyncThunk<
  ClaimScratchCardResponse,
  string,
  { rejectValue: ApiError }
>(
  "scratchCard/claimScratchCard",
  async (scratchCardId, { rejectWithValue }) => {
    try {
      return await claimScratchCard(scratchCardId);
    } catch (error: any) {
      return rejectWithValue({
        message: error.message || "Unable to claim scratch card.",
      });
    }
  },
);


export const getMyWalletThunk = createAsyncThunk(
  "scratchCard/getMyWallet",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMyWallet();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);


const scratchCardSlice = createSlice({
  name: "scratchCard",
  initialState,

  reducers: {
    clearScratchCardError: (state) => {
      state.isError = null;
    },

    resetScratchCardState: (state) => {
      state.isSuccess = false;
      state.isError = null;
    },

setScratchRevealed: (state, action: PayloadAction<boolean>) => {
  state.isRevealed = action.payload;
},

setSelectedScratchCard: (state, action: PayloadAction<string | null>) => {
  state.selectedScratchCardId = action.payload;
},

setReviewBookingId: (state, action: PayloadAction<string | null>) => {
  state.reviewBookingId = action.payload;
},

resetScratchCardUI: (state) => {
  state.isRevealed = false;
  state.isClaimed = false;
  state.selectedScratchCardId = null;
  state.reviewBookingId = null;
},
resetScratchCardForNewCard: (state) => {
  state.isRevealed = false;
  state.isClaimed = false;
  state.isSuccess = false;
  state.isError = null;
  state.selectedScratchCardId = null;
},
  },

  extraReducers: (builder) => {
    builder

      // Get scratch cards
      .addCase(getMyScratchCardsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getMyScratchCardsThunk.fulfilled, (state, action) => {
  state.isLoading = false;
  state.scratchCards = action.payload.scratchCards;

  if (action.payload.wallet) {
    state.wallet = action.payload.wallet;
  }
})
      .addCase(getMyScratchCardsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message || "Unable to fetch scratch cards.";
      })

      // Claim scratch card
      .addCase(claimScratchCardThunk.pending, (state) => {
        state.isClaiming = true;
        state.isError = null;
      })

//       .addCase(claimScratchCardThunk.fulfilled, (state, action) => {
//         state.isClaiming = false;
//         state.isSuccess = true;

//         state.isRevealed = true;
// state.isClaimed = true;

//         // Update wallet only after backend confirms claim
//         state.wallet = action.payload.wallet;

//         // Update the claimed card
//         // const claimedCard = state.scratchCards.find(
//         //   (card) => card.status === "available"
//         // );

//         // if (claimedCard) {
//         //   claimedCard.status = "claimed";
//         //   claimedCard.scratchedAt = new Date().toISOString();
//         //   claimedCard.claimedAt = new Date().toISOString();
//         // }

//         const claimedCard = state.scratchCards.find(
//           (card) => card._id === action.meta.arg,
//         );

//         if (claimedCard) {
//           claimedCard.status = "claimed";
//           claimedCard.scratchedAt = new Date().toISOString();
//           claimedCard.claimedAt = new Date().toISOString();
//         }
//       })

.addCase(claimScratchCardThunk.fulfilled, (state, action) => {
  state.isClaiming = false;
  state.isClaimed = true;
  state.isRevealed = true;
  state.wallet = action.payload.wallet;
})
      .addCase(claimScratchCardThunk.rejected, (state, action) => {
        state.isClaiming = false;
        state.isError =
          action.payload?.message || "Unable to claim scratch card.";
      })
.addCase(getMyWalletThunk.fulfilled, (state, action) => {
  state.wallet = action.payload.wallet;
})
      
  },
});

export const { resetScratchCardForNewCard, setReviewBookingId, clearScratchCardError, resetScratchCardState, setSelectedScratchCard, setScratchRevealed, resetScratchCardUI } =
  scratchCardSlice.actions;

export default scratchCardSlice.reducer;
