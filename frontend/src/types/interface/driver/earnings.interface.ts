
export interface EarningsPassenger {
  _id: string;
  name: string;
  profileImage?: string;
}

export interface EarningsTransaction {
  _id: string;
  bookingId: string;
  rideId: string;
  passenger: EarningsPassenger | null;
  amount: number;
  paymentMethod: string;
  paymentStatus: "paid" | "pending" | "failed" | "refunded";
  date: string;
  createdAt: string;
  paidAt?: string | null;
}

export interface EarningsSummary {
  totalEarnings: number;
  pendingEarnings: number;
  totalTransactions: number;
  completedTransactions: number;
  pendingTransactions: number;
}

export interface EarningsPagination {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
}

export interface DriverEarningsResponse {
  success: boolean;
  message: string;
  summary: EarningsSummary;
  pagination: EarningsPagination;
  data: EarningsTransaction[];
}

export type EarningsPeriod = "weekly" | "monthly";

export interface EarningsState {
  summary: EarningsSummary;
  transactions: EarningsTransaction[];
  pagination: EarningsPagination;
  period: EarningsPeriod;
  isLoading: boolean;
  error: string | null;
}
