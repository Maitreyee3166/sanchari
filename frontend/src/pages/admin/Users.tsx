import {
  Box,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Search, SlidersHorizontal, User } from "lucide-react";
import UserTable from "../../components/admin/user/UserTable";

const Users = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f7f9fc",
        p: { xs: 2, md: 3.5 },
        mt: "45px",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #edf0f5",
          bgcolor: "#fff",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: { xs: 2, md: 3 },
            borderBottom: "1px solid #edf0f5",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            sx={{ justifyContent: "space-between", alignItems: "center" }}
            spacing={2}
          >
            <Stack direction="row" sx={{ alignItems: "center", gap: 1.5 }}>
              <Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "primary.light",
                      color: "primary.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <User size={22} />
                  </Box>
                  <Typography
                    sx={{ fontSize: 18, fontWeight: 750 }}
                    color="text.primary"
                  >
                    All Passengers
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ fontSize: 13, ml: 7 }}>
                  A complete overview of registered users
                </Typography>
              </Box>
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <TextField
                size="small"
                placeholder="Search name, email, phone..."
                sx={{
                  minWidth: { sm: 270 },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    bgcolor: "#fafbfd",
                    fontSize: 13,
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search size={18} color="#94a3b8" />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Select
                size="small"
                value={status}
                sx={{
                  minWidth: 145,
                  borderRadius: 2,
                  bgcolor: "#fafbfd",
                  fontSize: 13,
                }}
                startAdornment={
                  <InputAdornment position="start">
                    <SlidersHorizontal size={16} color="#64748b" />
                  </InputAdornment>
                }
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Blocked">Blocked</MenuItem>
              </Select>
            </Stack>
          </Stack>
        </Box>

        {/* Table */}
        <UserTable />
      </Paper>
    </Box>
  );
};

export default Users;