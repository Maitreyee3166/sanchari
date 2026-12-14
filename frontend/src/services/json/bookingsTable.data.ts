
export const bookingTableHeadings: string[] = [
  "Booking ID",
  "Rider",
  "Driver",
  "Route",
  "Date & Time",
  "Fare",
  "Payment",
  "Status",
  "Actions",
];


export const getBookingStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "confirmed":
      return { color: "primary.main", bgcolor: "primary.light" };
    case "pending":
      return { color: "warning.dark", bgcolor: "warning.light" };
    case "completed":
      return { color: "success.main", bgcolor: "success.light" };
    case "cancelled":
      return { color: "error.main", bgcolor: "error.light" };
    default:
      return { color: "text.secondary", bgcolor: "action.hover" };
  }
};

export const getPaymentStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "paid":
      return { color: "success.main", bgcolor: "success.light" };
    case "pending":
    case "processing":
      return { color: "warning.dark", bgcolor: "warning.light" };
    case "refunded":
      return { color: "info.main", bgcolor: "info.light" };
    case "failed":
      return { color: "error.main", bgcolor: "error.light" };
    default:
      return { color: "text.secondary", bgcolor: "action.hover" };
  }
};

export const formatBookingDate = (value?: string) => {
  if (!value) return "N/A";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatBookingTime = (value?: string) => {
  if (!value) return "N/A";

  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
