
export interface ChatUser {
  _id: string;
  name: string;
  profileImage?: string;
}

export interface ChatLastMessage {
  _id: string;
  message: string;
  senderId: string;
  createdAt: string;
}

export interface Chat {
  _id: string;
  rideId: string;
  bookingId: string;
  passengerId: string;
  driverId: string;
  chatUser: ChatUser;
  lastMessage: ChatLastMessage | null;
  lastMessageAt: string | null;
  unreadCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface Message {
  _id: string;
  chatId: string;
  senderId: string;
  receiverId: string;
  message: string;
  messageType: "text";
  isRead: boolean;
  readAt?: string | null;
  createdAt: string;
  sender?: ChatUser;
}

export interface ChatPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface ChatState {
  chats: Chat[];
  messages: Message[];
  activeChat: Chat | null;
  pagination: ChatPagination | null;
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  totalUnreadCount: number;
}

export interface SendMessagePayload {
  chatId: string;
  message: string;
}

export interface NewMessagePayload extends Message {}

export interface MessageReadPayload {
  chatId: string;
  readerId: string;
  modifiedCount?: number;
}
