
import { endpoint } from "../../services/helper/endpoint";
import api from "../api";

// Get passenger's scratch cards
export const getMyScratchCards = async () => {
  try {
    const response = await api.get(
      endpoint.payment.user.getMyScratchCards
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        "Unable to retrieve scratch cards."
    );
  }
};

// Claim a scratch card after scratching
export const claimScratchCard = async (scratchCardId: string) => {
  try {
    const response = await api.post(
      `${endpoint.payment.user.claimScratchCard}/${scratchCardId}/claim`
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        "Unable to claim scratch card."
    );
  }
};


export const getMyWallet = async () => {
  try {
    const response = await api.get(
      endpoint.payment.user.earnedCoins
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        "Unable to retrieve coins."
    );
  }
};
