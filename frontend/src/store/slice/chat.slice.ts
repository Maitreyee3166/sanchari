
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  Chat,
  ChatState,
  Message,
  MessageReadPayload,
} from "../../types/interface/chat/chat.interface";

import {
  createChatfns,
  getMyChatsfns,
  getChatMessagesfns,
  sendChatMessagefns,
  markChatMessagesReadfns,
} from "../../api/api-function/chat.function";

// ================= INITIAL STATE =================

const initialState: ChatState = {
  chats: [],
  messages: [],
  activeChat: null,
  pagination: null,
  isLoading: false,
  isSending: false,
  error: null,
  totalUnreadCount: 0,
};

// ================= ASYNC THUNKS =================

// Create or retrieve chat using bookingId
export const createChatThunk = createAsyncThunk(
  "chat/createChat",
  async (bookingId: string, { rejectWithValue }) => {
    try {
      const response = await createChatfns(bookingId);

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Unable to create chat"
        );
      }

      return response.data as Chat;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to create chat"
      );
    }
  }
);

// Get all chats
export const getMyChatsThunk = createAsyncThunk(
  "chat/getMyChats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMyChatsfns();

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Unable to fetch chats"
        );
      }

      return response.data as Chat[];
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to fetch chats"
      );
    }
  }
);

// Get chat messages
export const getChatMessagesThunk = createAsyncThunk(
  "chat/getMessages",
  async (
    {
      chatId,
      page = 1,
      limit = 20,
    }: {
      chatId: string;
      page?: number;
      limit?: number;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await getChatMessagesfns(
        chatId,
        page,
        limit
      );

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Unable to fetch messages"
        );
      }

      return {
        chatId,
        messages: response.data as Message[],
        pagination: response.pagination,
      };
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to fetch messages"
      );
    }
  }
);

// Send message
export const sendChatMessageThunk = createAsyncThunk(
  "chat/sendMessage",
  async (
    {
      chatId,
      message,
    }: {
      chatId: string;
      message: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await sendChatMessagefns(
        chatId,
        message
      );

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Unable to send message"
        );
      }

      return response.data as Message;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to send message"
      );
    }
  }
);

// Mark messages as read
export const markChatMessagesReadThunk = createAsyncThunk(
  "chat/markRead",
  async (chatId: string, { rejectWithValue }) => {
    try {
      const response = await markChatMessagesReadfns(chatId);

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Unable to mark messages as read"
        );
      }

      return {
        chatId,
        modifiedCount: response.modifiedCount ?? 0,
      };
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to mark messages as read"
      );
    }
  }
);

// ================= SLICE =================

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    // Set active chat directly
    setActiveChat: (
      state,
      action: PayloadAction<Chat | null>
    ) => {
      if (state.activeChat?._id !== action.payload?._id) {
        state.messages = [];
        state.pagination = null;
      }

      state.activeChat = action.payload;
    },

    // Select chat using bookingId
    setActiveChatByBookingId: (
      state,
      action: PayloadAction<string>
    ) => {
      const chat = state.chats.find(
        (item) => item.bookingId === action.payload
      );

      if (chat) {
        if (state.activeChat?._id !== chat._id) {
          state.messages = [];
          state.pagination = null;
        }

        state.activeChat = chat;
      }
    },

    // Add incoming real-time message
    receiveMessage: (
      state,
      action: PayloadAction<Message>
    ) => {
      const incomingMessage = action.payload;

      const exists = state.messages.some(
        (item) => item._id === incomingMessage._id
      );

      if (exists) return;

      const isActiveChat =
        state.activeChat?._id === incomingMessage.chatId;

      if (isActiveChat) {
        state.messages.push(incomingMessage);
      }

      const chat = state.chats.find(
        (item) => item._id === incomingMessage.chatId
      );

      if (chat) {
        chat.lastMessage = {
          _id: incomingMessage._id,
          message: incomingMessage.message,
          senderId: incomingMessage.senderId,
          createdAt: incomingMessage.createdAt,
        };

        chat.lastMessageAt = incomingMessage.createdAt;

        if (!isActiveChat) {
          chat.unreadCount += 1;
        }
      }

      state.totalUnreadCount = state.chats.reduce(
        (total, item) => total + item.unreadCount,
        0
      );

      state.chats.sort(
        (a, b) =>
          new Date(b.lastMessageAt ?? b.createdAt).getTime() -
          new Date(a.lastMessageAt ?? a.createdAt).getTime()
      );
    },

    // Add sent message
    addSentMessage: (
      state,
      action: PayloadAction<Message>
    ) => {
      const message = action.payload;

      const exists = state.messages.some(
        (item) => item._id === message._id
      );

      if (
        !exists &&
        state.activeChat?._id === message.chatId
      ) {
        state.messages.push(message);
      }

      const chat = state.chats.find(
        (item) => item._id === message.chatId
      );

      if (chat) {
        chat.lastMessage = {
          _id: message._id,
          message: message.message,
          senderId: message.senderId,
          createdAt: message.createdAt,
        };

        chat.lastMessageAt = message.createdAt;
      }

      state.chats.sort(
        (a, b) =>
          new Date(b.lastMessageAt ?? b.createdAt).getTime() -
          new Date(a.lastMessageAt ?? a.createdAt).getTime()
      );
    },

    // Increment unread count
    incrementUnreadCount: (
      state,
      action: PayloadAction<string>
    ) => {
      const chat = state.chats.find(
        (item) => item._id === action.payload
      );

      if (chat) {
        chat.unreadCount += 1;
        state.totalUnreadCount += 1;
      }
    },

    // Update messages read through Socket.IO
    updateMessagesRead: (
      state,
      action: PayloadAction<MessageReadPayload>
    ) => {
      const { chatId, readerId } = action.payload;

      if (state.activeChat?._id === chatId) {
        state.messages.forEach((message) => {
          if (
            message.chatId === chatId &&
            message.receiverId === readerId &&
            !message.isRead
          ) {
            message.isRead = true;
            message.readAt = new Date().toISOString();
          }
        });
      }

      const chat = state.chats.find(
        (item) => item._id === chatId
      );

      if (chat) {
        chat.unreadCount = 0;
      }

      state.totalUnreadCount = state.chats.reduce(
        (total, item) => total + item.unreadCount,
        0
      );
    },

    // Clear unread count for one chat
    clearChatUnreadCount: (
      state,
      action: PayloadAction<string>
    ) => {
      const chat = state.chats.find(
        (item) => item._id === action.payload
      );

      if (chat) {
        chat.unreadCount = 0;
      }

      state.totalUnreadCount = state.chats.reduce(
        (total, item) => total + item.unreadCount,
        0
      );
    },

    // Clear chat messages
    clearChatMessages: (state) => {
      state.messages = [];
      state.pagination = null;
    },

    // Clear chat error
    clearChatError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE CHAT
      .addCase(createChatThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(createChatThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const existingIndex = state.chats.findIndex(
          (chat) => chat._id === action.payload._id
        );

        if (existingIndex !== -1) {
          state.chats[existingIndex] = action.payload;
        } else {
          state.chats.unshift(action.payload);
        }

        state.activeChat = action.payload;
        state.messages = [];
        state.pagination = null;
      })

      .addCase(createChatThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // GET MY CHATS
      .addCase(getMyChatsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getMyChatsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.chats = action.payload;

        state.totalUnreadCount = action.payload.reduce(
          (total, chat) => total + chat.unreadCount,
          0
        );

        if (state.activeChat) {
          state.activeChat =
            action.payload.find(
              (chat) => chat._id === state.activeChat?._id
            ) ?? null;
        } else if (action.payload.length === 1) {
          state.activeChat = action.payload[0];
        }
      })

      .addCase(getMyChatsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // GET MESSAGES
      .addCase(getChatMessagesThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getChatMessagesThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const {
          chatId,
          messages,
          pagination,
        } = action.payload;

        const selectedChat = state.chats.find(
          (chat) => chat._id === chatId
        );

        if (
          state.activeChat?._id !== chatId &&
          !selectedChat
        ) {
          return;
        }

        if (state.activeChat?._id !== chatId) {
          state.activeChat = selectedChat ?? null;
        }

        if (pagination.page === 1) {
          state.messages = messages;
        } else {
          const existingIds = new Set(
            state.messages.map((message) => message._id)
          );

          const olderMessages = messages.filter(
            (message) => !existingIds.has(message._id)
          );

          state.messages = [
            ...olderMessages,
            ...state.messages,
          ];
        }

        state.pagination = pagination;
      })

      .addCase(getChatMessagesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // SEND MESSAGE
      .addCase(sendChatMessageThunk.pending, (state) => {
        state.isSending = true;
        state.error = null;
      })

      .addCase(sendChatMessageThunk.fulfilled, (state, action) => {
        state.isSending = false;

        const message = action.payload;

        const exists = state.messages.some(
          (item) => item._id === message._id
        );

        if (
          !exists &&
          state.activeChat?._id === message.chatId
        ) {
          state.messages.push(message);
        }

        const chat = state.chats.find(
          (item) => item._id === message.chatId
        );

        if (chat) {
          chat.lastMessage = {
            _id: message._id,
            message: message.message,
            senderId: message.senderId,
            createdAt: message.createdAt,
          };

          chat.lastMessageAt = message.createdAt;
        }

        state.chats.sort(
          (a, b) =>
            new Date(b.lastMessageAt ?? b.createdAt).getTime() -
            new Date(a.lastMessageAt ?? a.createdAt).getTime()
        );
      })

      .addCase(sendChatMessageThunk.rejected, (state, action) => {
        state.isSending = false;
        state.error = action.payload as string;
      })

      // MARK READ
      .addCase(markChatMessagesReadThunk.fulfilled, (state, action) => {
        const { chatId } = action.payload;

        state.messages.forEach((message) => {
          if (
            message.chatId === chatId &&
            !message.isRead
          ) {
            message.isRead = true;
            message.readAt = new Date().toISOString();
          }
        });

        const chat = state.chats.find(
          (item) => item._id === chatId
        );

        if (chat) {
          chat.unreadCount = 0;
        }

        state.totalUnreadCount = state.chats.reduce(
          (total, item) => total + item.unreadCount,
          0
        );
      })

      .addCase(markChatMessagesReadThunk.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});


export const {
  setActiveChat,
  setActiveChatByBookingId,
  receiveMessage,
  addSentMessage,
  incrementUnreadCount,
  updateMessagesRead,
  clearChatUnreadCount,
  clearChatMessages,
  clearChatError,
} = chatSlice.actions;

export default chatSlice.reducer;
