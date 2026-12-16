
  export interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  rideRequestId?: string;
  driverId?: string;
  passengerId?: string;
  rideId?: string | null;
  createdAt: string;
  read: boolean;
  bookingId?: string;
}


export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isDropdownOpen: boolean;
}
