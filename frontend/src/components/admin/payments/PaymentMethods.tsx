
import { Box, Grid, Paper, Stack, Typography } from "@mui/material";

import { CreditCard, IndianRupee } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const PaymentMethods = () => {
  const { paymentMethods } = useAppSelector(
    (state) => state.adminPayment
  );

  const methods = [
    {
      name: "Online",
      value: "online",
      icon: <CreditCard size={20} />,
    },
    {
      name: "Cash",
      value: "cash",
      icon: <IndianRupee size={20} />,
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        mb: 3,
        border: "1px solid #E5E7EB",
        borderRadius: 3,
      }}
    >
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 700,
          color: "#111827",
          mb: 2,
        }}
      >
        Payment Methods
      </Typography>

      <Grid container spacing={2}>
        {methods.map((method) => {
          const count =
            paymentMethods.find(
              (item) => item.method === method.value
            )?.count || 0;

          return (
            <Grid
              key={method.value}
              size={{ xs: 6, sm: 4, md: 3 }}
            >
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#F8FAFC",
                  border: "1px solid #F1F5F9",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: "center" }}
                >
                  <Box sx={{ color: "#059669", display: "flex" }}>
                    {method.icon}
                  </Box>

                  <Typography
                    sx={{ fontSize: 12, color: "#64748B" }}
                  >
                    {method.name}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    fontSize: 22,
                    fontWeight: 700,
                    mt: 1,
                  }}
                >
                  {count}
                </Typography>

                <Typography
                  sx={{ fontSize: 11, color: "#94A3B8" }}
                >
                  Transactions
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Paper>
  );
};

export default PaymentMethods;
