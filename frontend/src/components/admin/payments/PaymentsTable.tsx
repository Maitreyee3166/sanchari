
import {
  Avatar,
  Box,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import { Eye, Trash } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  openPaymentDetails,
  setPaymentPage,
  setPaymentRowsPerPage,
} from "../../../store/slice/adminPayment.slice";

const statusStyles: Record<
  string,
  { color: string; bg: string; label: string }
> = {
  paid: {
    color: "#059669",
    bg: "#ECFDF5",
    label: "Successful",
  },
  pending: {
    color: "#D97706",
    bg: "#FEF3C7",
    label: "Pending",
  },
  processing: {
    color: "#2563EB",
    bg: "#DBEAFE",
    label: "Processing",
  },
  failed: {
    color: "#DC2626",
    bg: "#FEE2E2",
    label: "Failed",
  },
  refunded: {
    color: "#7C3AED",
    bg: "#F3E8FF",
    label: "Refunded",
  },
};

const PaymentsTable = () => {
  const dispatch = useAppDispatch();

  const {
    payments,
    pagination,
    page,
    rowsPerPage,
    isLoading,
  } = useAppSelector((state) => state.adminPayment);

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      {/* Table heading */}
      <Box sx={{ p: 2.5 }}>
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 700,
            color: "#111827",
          }}
        >
          Transaction History
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            color: "#94A3B8",
            mt: 0.5,
          }}
        >
          {pagination.totalTransactions} transaction(s) found
        </Typography>
      </Box>

      {/* Table */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 1000 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F8FAFC" }}>
              {[

                "Passenger",
                "Booking ID",
                "Transaction ID",
                "Amount",
                "Method",
                "Date",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#64748B",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : payments.length > 0 ? (
              payments.map((payment) => {
                const status =
                  statusStyles[payment.paymentStatus] ||
                  statusStyles.pending;

                return (
                  <TableRow key={payment._id} hover>

                    {/* Passenger */}
                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={1.2}
                        sx={{ alignItems: "center" }}
                      >
                        <Avatar
                          src={payment.passenger?.image || undefined}
                          sx={{
                            width: 34,
                            height: 34,
                            bgcolor: "#D1FAE5",
                            color: "#047857",
                            fontSize: 13,
                          }}
                        >
                          {payment.passenger?.name?.charAt(0) || "U"}
                        </Avatar>

                        <Box>
                          <Typography
                            sx={{
                              fontSize: 13,
                              fontWeight: 600,
                            }}
                          >
                            {payment.passenger?.name || "Unknown"}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 11,
                              color: "#94A3B8",
                            }}
                          >
                            {payment.passenger?.email || "No email"}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    {/* Booking ID */}
                    <TableCell sx={{ fontSize: 13 }}>
                      {payment.bookingIdText || payment.bookingId}
                    </TableCell>

                    {/* Transaction ID */}
                    <TableCell
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#059669",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {payment.transactionId}
                    </TableCell>


                    {/* Amount */}
                    <TableCell
                      sx={{ fontSize: 13, fontWeight: 700 }}
                    >
                      ₹{payment.amount.toLocaleString("en-IN")}
                    </TableCell>

                    {/* Payment method */}
                    <TableCell sx={{ fontSize: 13 }}>
                      {payment.paymentMethod === "online"
                        ? "Online"
                        : "Cash"}
                    </TableCell>

                    {/* Date */}
                    <TableCell>
                      <Typography sx={{ fontSize: 12 }}>
                        {new Date(
                          payment.createdAt
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#94A3B8",
                        }}
                      >
                        {new Date(
                          payment.createdAt
                        ).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Chip
                        label={status.label}
                        size="small"
                        sx={{
                          color: status.color,
                          bgcolor: status.bg,
                          fontWeight: 600,
                          fontSize: 11,
                        }}
                      />
                    </TableCell>

                    {/* Details action */}
                    <TableCell
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              justifyContent: "center",
                               pt: 5,
                      pb: 5
                            }}
                          >
                            <Tooltip title="View Review">
                              <IconButton
                                size="small"
                                sx={{ color: "primary.main" }}
                                aria-label="View review"
                              >
                                <Eye size={18} />
                              </IconButton>
                            </Tooltip>
                    
                            <Tooltip title="Delete Review">
                              <IconButton
                                size="small"
                                sx={{ color: "error.main" }}
                                aria-label="Delete review"
                              >
                                <Trash size={18} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{ py: 5 }}
                >
                  <Typography
                    sx={{ color: "#94A3B8", fontSize: 13 }}
                  >
                    No transactions found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Server pagination */}
      <TablePagination
        component="div"
        count={pagination.totalTransactions}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        onPageChange={(_, newPage) =>
          dispatch(setPaymentPage(newPage))
        }
        onRowsPerPageChange={(event) =>
          dispatch(
            setPaymentRowsPerPage(
              Number(event.target.value)
            )
          )
        }
      />
    </Paper>
  );
};

export default PaymentsTable;
