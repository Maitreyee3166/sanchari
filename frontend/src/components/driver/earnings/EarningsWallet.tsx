
import { Box, Paper, Stack, Typography } from "@mui/material";
import { Wallet, IndianRupee } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const EarningsWallet = () => {
  const { summary } = useAppSelector((state) => state.earnings);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
        gap: 2.5,
        mb: 4,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          background: "linear-gradient(120deg, #047857, #059669, #10b981)",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
            right: -50,
            top: -70,
          }}
        />

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Box>
            <Typography sx={{ fontSize: 13, color: "#d1fae5" }}>
              Total Confirmed Earnings
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 30, sm: 40 },
                fontWeight: 800,
                mt: 1,
              }}
            >
              ₹{summary.totalEarnings.toLocaleString("en-IN")}
            </Typography>
          </Box>

          <Wallet size={30} color="#d1fae5" />
        </Stack>

        <Typography sx={{ fontSize: 12, color: "#d1fae5", mt: 2 }}>
          Earnings from successfully verified ride payments.
        </Typography>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Typography sx={{ fontWeight: 800, fontSize: 16, mb: 2 }}>
          Payment Summary
        </Typography>

        <Stack spacing={2.5}>
          <Box>
            <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
              Successfully Paid
            </Typography>

            <Typography
              sx={{
                fontSize: 23,
                fontWeight: 800,
                color: "#059669",
                mt: 0.5,
              }}
            >
              ₹{summary.totalEarnings.toLocaleString("en-IN")}
            </Typography>
          </Box>

          <Box>
            <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
              Awaiting Payment
            </Typography>

            <Typography
              sx={{
                fontSize: 23,
                fontWeight: 800,
                color: "#d97706",
                mt: 0.5,
              }}
            >
              ₹{summary.pendingEarnings.toLocaleString("en-IN")}
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", color: "#64748b" }}
          >
            <IndianRupee size={15} />
            <Typography sx={{ fontSize: 11 }}>
              Amounts are shown in INR.
            </Typography>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
};

export default EarningsWallet;
