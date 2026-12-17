import { useEffect, useMemo, useRef } from "react";
import { Send, MessageCircle, CheckCheck, UserRound } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getChatMessagesThunk,
  sendChatMessageThunk,
  markChatMessagesReadThunk,
} from "../../store/slice/chat.slice";

import type { ChatUser } from "../../types/interface/chat/chat.interface";

interface ChatWindowProps {
  chatId: string;
  currentUserId: string;
  chatUser?: ChatUser | null;
}

const ChatWindow = ({ chatId, currentUserId, chatUser }: ChatWindowProps) => {
  const displayUser = chatUser ?? {
    _id: "",
    name: "Passenger",
    profileImage: "",
  };

  const dispatch = useAppDispatch();

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const readRequestRef = useRef<string>("");

  const { messages, chats, activeChat, isLoading, isSending } = useAppSelector(
    (state) => state.chat,
  );

  // Find the correct chat for this booking.
  const currentChat =
    chats.find((chat) => chat._id === chatId) ??
    (activeChat?._id === chatId ? activeChat : null);

  const canSendMessage = currentChat?.isActive ?? false;

  // Get only messages belonging to this chat.
  const chatMessages = useMemo(
    () => messages.filter((message) => message.chatId === chatId),
    [messages, chatId],
  );

  // Load chat messages when the component mounts or chat changes.
  useEffect(() => {
    readRequestRef.current = "";

    dispatch(
      getChatMessagesThunk({
        chatId,
        page: 1,
        limit: 20,
      }),
    );
  }, [dispatch, chatId]);

  // Mark incoming messages as read.
  useEffect(() => {
    const hasUnreadMessages = chatMessages.some(
      (message) => message.receiverId === currentUserId && !message.isRead,
    );

    if (!hasUnreadMessages) {
      readRequestRef.current = "";
      return;
    }

    if (readRequestRef.current === chatId) return;

    readRequestRef.current = chatId;

    dispatch(markChatMessagesReadThunk(chatId))
      .unwrap()
      .catch((error) => {
        readRequestRef.current = "";
        console.error("Failed to mark messages as read:", error);
      });
  }, [dispatch, chatId, currentUserId, chatMessages]);

  // Scroll to the latest message.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [chatMessages.length]);

  // Send a message.
  const handleSendMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = inputRef.current?.value.trim();

    if (!message || isSending) return;

    if (!canSendMessage) {
      toast.error("Messaging is unavailable for this booking.");
      return;
    }

    try {
      await dispatch(
        sendChatMessageThunk({
          chatId,
          message,
        }),
      ).unwrap();

      if (inputRef.current) {
        inputRef.current.value = "";
        inputRef.current.focus();
      }
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to send message.",
      );
    }
  };

  // Format message time.
  const formatMessageTime = (date: string) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section className="flex h-[550px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Chat Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-emerald-800/20 bg-emerald-700 px-4 py-3.5 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-white text-emerald-700">
            {displayUser.profileImage ? (
              <img
                src={displayUser.profileImage}
                alt={displayUser.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={22} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold sm:text-base">
              {displayUser.name}
            </h2>

            <p className="text-xs text-emerald-100">Sanchari Ride Chat</p>
          </div>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
          <MessageCircle size={19} />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-3 py-4 sm:px-5">
        <div className="flex justify-center">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
            Your ride conversation
          </span>
        </div>

        {isLoading && chatMessages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
          </div>
        ) : chatMessages.length === 0 ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <MessageCircle size={30} />
            </div>

            <h3 className="text-sm font-semibold text-slate-700">
              Start a conversation
            </h3>

            <p className="mt-1 max-w-[250px] text-xs leading-5 text-slate-500">
              Send a message to coordinate your ride with {displayUser.name}.
            </p>
          </div>
        ) : (
          chatMessages.map((message) => {
            const isMine = message.senderId === currentUserId;

            return (
              <div
                key={message._id}
                className={`flex w-full ${
                  isMine ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] break-words rounded-2xl px-3.5 py-2.5 shadow-sm sm:max-w-[75%] ${
                    isMine
                      ? "rounded-br-sm bg-emerald-600 text-white"
                      : "rounded-bl-sm border border-slate-100 bg-white text-slate-800"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words text-sm leading-6">
                    {message.message}
                  </p>

                  <div
                    className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                      isMine ? "text-emerald-100" : "text-slate-400"
                    }`}
                  >
                    <span>{formatMessageTime(message.createdAt)}</span>

                    {isMine && (
                      <CheckCheck
                        size={13}
                        className={
                          message.isRead ? "text-sky-200" : "text-emerald-100"
                        }
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}

        <div ref={bottomRef} />
      </div>

      {/* Message Input */}
      <div className="shrink-0 border-t border-slate-200 bg-white p-3 sm:p-4">
        {canSendMessage ? (
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={2000}
              placeholder="Type your message..."
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
            />

            <button
              type="submit"
              disabled={isSending}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        ) : (
          <div className="rounded-xl bg-slate-100 px-3 py-3 text-center text-xs font-medium text-slate-500">
            This conversation is closed. You can view previous messages.
          </div>
        )}
      </div>
    </section>
  );
};

export default ChatWindow;
