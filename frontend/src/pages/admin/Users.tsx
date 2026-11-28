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

import { Search, SlidersHorizontal } from "lucide-react";
import UserTable from "../../components/admin/UserTable";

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
      {/* Page Header */}

      {/* <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{marginBottom: 4, justifyContent: "space-between",
        alignItems: "flex-start"}}
        
      >
        <Box>
          <Typography
            variant="h4"
            color="#172033"
            sx={{letterSpacing: "-1px", fontWeight: 800}}
          >
            User Management
          </Typography>

          <Typography
            color="#8490a3"
            sx={{ mt: 0.7, fontWeight: 14}}

          >
            Manage and monitor your Sanchari passengers.
          </Typography>
        </Box>
      </Stack> */}

      {/* Main User Section */}

      <Paper
        elevation={0}
        sx={{
          border: "1px solid #edf0f5",
          bgcolor: "#fff",
          overflow: "hidden",
        }}
      >
        {/* Table Header */}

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
            <Box>
              <Typography
                sx={{ fontSize: 18, fontWeight: 750 }}
                color="#172033"
              >
                All Passengers
              </Typography>

              <Typography color="#94a0b1" sx={{ fontSize: 13, marginTop: 1 }}>
                A complete overview of registered users
              </Typography>
            </Box>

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
