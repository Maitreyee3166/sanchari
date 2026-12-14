
import {
  Box,
  Button,
  InputAdornment,
  Paper,
  TextField,
} from "@mui/material";

import { Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setAllRideSearch,
  setSelectedRideStatus,
} from "../../../store/slice/driver.slice";

import type { DriverRideCategory } from "../../../types/interface/driver/driver.interface";

const RideStatusFilters = () => {
  const dispatch = useAppDispatch();

  const { selectedRideStatus, allRideSearch } =
    useAppSelector((state) => state.driver);

  const statusTabs: {
    label: string;
    value: DriverRideCategory;
  }[] = [
    { label: "All", value: "all" },
    { label: "Upcoming", value: "upcoming" },
    { label: "Ongoing", value: "ongoing" },
    { label: "Completed", value: "completed" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Rejected", value: "rejected" },
  ];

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
      {/* Status Tabs */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 1,
          mb: 2,
          "&::-webkit-scrollbar": {
            display: "none",
          },
          scrollbarWidth: "none",
        }}
      >
        {statusTabs.map((tab) => {
          const isActive = selectedRideStatus === tab.value;
    
          return (
            <Button
              key={tab.value}
              onClick={() =>
                dispatch(setSelectedRideStatus(tab.value))
              }
              sx={{
                flexShrink: 0,
                textTransform: "none",
                borderRadius: 2,
                px: 2,
                bgcolor: isActive ? "#059669" : "#f1f5f9",
                color: isActive ? "#fff" : "#64748b",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: isActive ? "#047857" : "#e2e8f0",
                },
              }}
            >
              {tab.label}
            </Button>
          );
        })}
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        size="small"
        placeholder="Search rides..."
        value={allRideSearch}
        onChange={(event) =>
          dispatch(setAllRideSearch(event.target.value))
        }
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} />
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
    </Paper>
  );
};

export default RideStatusFilters;
