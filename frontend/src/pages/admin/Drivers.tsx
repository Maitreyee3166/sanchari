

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

import {
  Search,
  SlidersHorizontal,
} from "lucide-react";
import DriverTable from "../../components/admin/DriverTable";

const Drivers = () => {
  
  return (
    <Box
      sx={{
        p: { md: 3 },
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        mt: "45px",
      
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        spacing={2}
      >
        {/* <Box>
          <Typography variant="h4" color="#0f172a">
            Drivers Management
          </Typography>
          <Typography color="text.secondary">
            Manage and monitor all registered drivers.
          </Typography>
        </Box> */}
      </Stack>

      {/* Statistics */}
      

      {/* Drivers Table */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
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
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 750 }}
                color="#172033">All Drivers</Typography>
            <Typography color="#94a0b1" sx={{ fontSize: 13, marginTop: 1 }}>
              View and manage registered drivers.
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

        <DriverTable />
      </Paper>
    </Box>
  );
};

export default Drivers;
