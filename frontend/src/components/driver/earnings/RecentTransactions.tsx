import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import { Download } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";


const RecentTransactions = () => {
  const { transactions, isLoading } = useAppSelector(
    (state) => state.earnings
  );

  const handleExport = () => {
    const headers = [
      "Transaction ID",
      "Booking ID",
      "Ride ID",
      "Passenger",
      "Date",
      "Amount",
      "Method",
      "Status",
    ];

    const rows = transactions.map((item) => [
      item._id,
      item.bookingId,
      item.rideId,
      item.passenger?.name || "Passenger",
      new Date(item.date).toLocaleDateString("en-IN"),
      item.amount,
      item.paymentMethod,
      item.paymentStatus,
    ]);

    const escapeCSV = (value: unknown) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "driver-earnings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return { bgcolor: "#ecfdf5", color: "#059669" };
      case "pending":
        return { bgcolor: "#fffbeb", color: "#d97706" };
      case "failed":
        return { bgcolor: "#fef2f2", color: "#dc2626" };
      default:
        return { bgcolor: "#f1f5f9", color: "#64748b" };
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        overflow: "hidden",
        mb: 4,
      }}
    >
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: 17 }}>
            Recent Transactions
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94a3b8", mt: 0.5 }}>
            Your recent ride payments and earnings.
          </Typography>
        </Box>

        <Button
          onClick={handleExport}
          disabled={transactions.length === 0}
          startIcon={<Download size={16} />}
          sx={{
            color: "#059669",
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          Download CSV
        </Button>
      </Box>

      <Divider />

      {isLoading ? (
        <Typography sx={{ p: 3, color: "#64748b" }}>
          Loading transactions...
        </Typography>
      ) : transactions.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <Typography sx={{ fontWeight: 700, color: "#334155" }}>
            No transactions found
          </Typography>

          <Typography sx={{ fontSize: 13, color: "#94a3b8", mt: 0.5 }}>
            Your ride payment history will appear here.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ overflowX: "auto" }}>
          <Box sx={{ minWidth: 720 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr 0.8fr",
                gap: 2,
                px: 3,
                py: 2,
                bgcolor: "#f8fafc",
              }}
            >
              {[
                "Transaction",
                "Passenger",
                "Date",
                "Method",
                "Amount",
              ].map((heading) => (
                <Typography
                  key={heading}
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#64748b",
                  }}
                >
                  {heading.toUpperCase()}
                </Typography>
              ))}
            </Box>

            {transactions.map((transaction) => (
              <Box
                key={transaction._id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr 0.8fr",
                  gap: 2,
                  alignItems: "center",
                  px: 3,
                  py: 2,
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                    {transaction._id.slice(-8).toUpperCase()}
                  </Typography>

                  <Typography sx={{ fontSize: 10, color: "#94a3b8" }}>
                    RIDE-{transaction.rideId.slice(-6).toUpperCase()}
                  </Typography>

                  <Chip
                    size="small"
                    label={transaction.paymentStatus}
                    sx={{
                      mt: 0.5,
                      height: 21,
                      fontSize: 10,
                      fontWeight: 600,
                      textTransform: "capitalize",
                      ...getStatusColor(transaction.paymentStatus),
                    }}
                  />
                </Box>

                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                  {transaction.passenger?.name || "Passenger"}
                </Typography>

                <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                  {formatDate(transaction.date)}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#475569",
                    textTransform: "capitalize",
                  }}
                >
                  {transaction.paymentMethod === "online" ? "CARD" : transaction.paymentMethod}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 800,
                    color:
                      transaction.paymentStatus === "paid"
                        ? "#059669"
                        : "#64748b",
                  }}
                >
                  {transaction.paymentStatus === "paid" ? "+" : ""}
                  ₹{transaction.amount.toLocaleString("en-IN")}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default RecentTransactions;
