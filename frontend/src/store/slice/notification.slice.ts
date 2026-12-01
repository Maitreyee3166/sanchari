import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  Notification,
  NotificationState,
} from "../../types/interface/notification.interface";

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  isDropdownOpen: false,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Notification>) => {
      const exists = state.notifications.some(
        (item) => item.id === action.payload.id,
      );

      if (!exists) {
        state.notifications.unshift(action.payload);

        if (!action.payload.read) {
          state.unreadCount += 1;
        }
      }
    },

    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(
        (item) => item.id === action.payload,
      );

      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },

    toggleNotificationDropdown: (state) => {
  state.isDropdownOpen = !state.isDropdownOpen;
},

closeNotificationDropdown: (state) => {
  state.isDropdownOpen = false;
},

    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

export const { addNotification,
  markAsRead,
  clearNotifications,
  toggleNotificationDropdown,
  closeNotificationDropdown,
 } =
  notificationSlice.actions;

export default notificationSlice.reducer;
