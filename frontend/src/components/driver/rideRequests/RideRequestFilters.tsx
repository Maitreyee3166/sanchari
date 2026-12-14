
import {
  Box,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import { Search, SlidersHorizontal } from "lucide-react";

const RideRequestFilters = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        mb: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Search passenger, pickup or destination..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={19} color="#94a3b8" />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        />

        <FormControl size="small" sx={{ minWidth: { xs: "100%", md: 175 } }}>
          <Select defaultValue="all" displayEmpty sx={{ borderRadius: 2 }}>
            <MenuItem value="all">All Match Scores</MenuItem>
            <MenuItem value="90">90% and above</MenuItem>
            <MenuItem value="80">80% and above</MenuItem>
            <MenuItem value="70">70% and above</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: { xs: "100%", md: 175 } }}>
          <Select
            defaultValue="match"
            sx={{ borderRadius: 2 }}
            startAdornment={
              <InputAdornment position="start">
                <SlidersHorizontal size={16} />
              </InputAdornment>
            }
          >
            <MenuItem value="match">Best Match</MenuItem>
            <MenuItem value="fare">Highest Fare</MenuItem>
            <MenuItem value="distance">Shortest Distance</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Paper>
  );
};

export default RideRequestFilters;
