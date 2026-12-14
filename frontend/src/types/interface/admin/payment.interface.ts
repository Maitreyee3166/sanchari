
export type PaymentStatus =
  | "pending"
  | "processing"
  | "paid"
  | "failed"
  | "refunded";

export type PaymentMethod = "online" | "cash";

export interface AdminPaymentPerson {
  _id: string;
  name: string;
  email?: string;
  image?: string;
}

export interface AdminPayment {
  _id: string;
  transactionId: string;

  bookingId: string;
  bookingIdText?: string;

  passenger: AdminPaymentPerson;
  driver: AdminPaymentPerson;

  ride?: {
    _id: string;
    pickupLocation?: {
      address?: string;
    };
    dropLocation?: {
      address?: string;
    };
    departureTime?: string;
  };

  amount: number;
  currency: string;

  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;

  razorpayOrderId?: string;
  razorpayPaymentId?: string;

  couponId?: string | null;

  paidAt?: string | null;
  createdAt: string;
}

export interface AdminPaymentStats {
  totalRevenue: number;
  successfulPayments: number;
  pendingPayments: number;
  totalRefunds: number;
  totalTransactions: number;
}

export interface PaymentMethodSummary {
  method: PaymentMethod;
  count: number;
}

export interface AdminPaymentPagination {
  currentPage: number;
  totalPages: number;
  totalTransactions: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface AdminPaymentsResponse {
  success: boolean;
  message: string;
  stats: AdminPaymentStats;
  paymentMethods: PaymentMethodSummary[];
  pagination: AdminPaymentPagination;
  payments: AdminPayment[];
}

export interface AdminPaymentParams {
  page: number;
  limit: number;
  search: string;
  status: string;
  method: string;
}

export interface AdminPaymentState {
  payments: AdminPayment[];

  stats: AdminPaymentStats;
  paymentMethods: PaymentMethodSummary[];
  pagination: AdminPaymentPagination;

  search: string;
  statusFilter: string;
  methodFilter: string;

  page: number;
  rowsPerPage: number;

  selectedPaymentId: string | null;

  isLoading: boolean;
  error: string | null;
}
