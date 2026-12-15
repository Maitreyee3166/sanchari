import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import {
  getMyScratchCards,
  claimScratchCard,
  getMyWallet,
} from "../../api/api-function/scratchCard.function";
import type { ApiError, ClaimScratchCardResponse, ScratchCardResponse, ScratchCardState } from "../../types/interface/user/scratchcard.interface";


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
  },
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

      .addCase(claimScratchCardThunk.pending, (state) => {
        state.isClaiming = true;
        state.isError = null;
      })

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
      });
  },
});

export const {
  resetScratchCardForNewCard,
  setReviewBookingId,
  clearScratchCardError,
  resetScratchCardState,
  setSelectedScratchCard,
  setScratchRevealed,
  resetScratchCardUI,
} = scratchCardSlice.actions;

export default scratchCardSlice.reducer;
