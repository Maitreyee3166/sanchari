
import {
  Box,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Search,
  SlidersHorizontal,
  User,
} from "lucide-react";

import DriverTable from "../../components/admin/user/DriverTable";

const Drivers = () => {
  return (
    <Box
      sx={{
        p: { md: 3 },
        bgcolor: "background.default",
        minHeight: "100vh",
        mt: "45px",
      }}
    >
      {/* Drivers Table */}
      <Paper
        elevation={0}
        sx={{
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: { xs: 2, md: 3 },
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Stack direction="row" sx={{ alignItems: "center", gap: 2 }}>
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

              <Box>
                <Typography
                  sx={{ fontSize: 18, fontWeight: 750 }}
                  color="text.primary"
                >
                  All Drivers
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{ fontSize: 13, mt: 1 }}
                >
                  View and manage registered drivers.
                </Typography>
              </Box>
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
            >
              <TextField
                size="small"
                placeholder="Search name, email, phone..."
                sx={{
                  minWidth: { sm: 270 },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    fontSize: 13,
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search size={18} color="currentColor" />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <TextField
                select
                size="small"
                defaultValue="All"
                sx={{
                  minWidth: 145,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    fontSize: 13,
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SlidersHorizontal size={16} />
                      </InputAdornment>
                    ),
                  },
                }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Blocked">Blocked</MenuItem>
              </TextField>
            </Stack>
          </Stack>
        </Box>

        {/* Table */}
        <DriverTable />
      </Paper>
    </Box>
  );
};

export default Drivers;
