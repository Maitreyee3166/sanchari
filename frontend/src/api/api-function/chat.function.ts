
import { endpoint } from "../../services/helper/endpoint";
import api from "../api";

// Create or retrieve chat for a booking
export const createChatfns = async (bookingId: string) => {
  try {
    const response = await api.post(`${endpoint.chat.create}/${bookingId}`);

    return response.data;
  } catch (error: any) {
    console.error("Create chat error:", error?.response?.data || error.message);

    throw error?.response?.data || error;
  }
};

// Get all chats of logged-in passenger or driver
export const getMyChatsfns = async () => {
  try {
    const response = await api.get(`${endpoint.chat.getall}`);

    return response.data;
  } catch (error: any) {
    console.error("Get chats error:", error?.response?.data || error.message);

    throw error?.response?.data || error;
  }
};

// Get messages with pagination
export const getChatMessagesfns = async (
  chatId: string,
  page = 1,
  limit = 20
) => {
  try {
    const response = await api.get(
      `${endpoint.chat.message}/${chatId}/messages`,
      {
        params: { page, limit },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Get chat messages error:",
      error?.response?.data || error.message
    );

    throw error?.response?.data || error;
  }
};

// Send a message
export const sendChatMessagefns = async (
  chatId: string,
  message: string
) => {
  try {
    const response = await api.post(`${endpoint.chat.messageSend}/${chatId}/messages/send`,
      
      { message }
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Send message error:",
      error?.response?.data || error.message
    );

    throw error?.response?.data || error;
  }
};

// Mark received messages as read
export const markChatMessagesReadfns = async (
  chatId: string
) => {
  try {
    const response = await api.patch(`${endpoint.chat.markRead}/${chatId}/read`);

    return response.data;
  } catch (error: any) {
    console.error(
      "Mark messages read error:",
      error?.response?.data || error.message
    );

    throw error?.response?.data || error;
  }
};
