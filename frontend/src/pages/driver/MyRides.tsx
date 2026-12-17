import { useEffect } from "react";
import { Box } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { getDriverAllRidesThunk } from "../../store/slice/driver.slice";
import RideStatusFilters from "../../components/driver/allRides/RideStatusFilters";
import RideList from "../../components/driver/allRides/RideList";

const MyRides = () => {
  const dispatch = useAppDispatch();

  const {
    selectedRideStatus,
    allRideSearch,
    pagination,
  } = useAppSelector((state) => state.driver);

  // Fetch rides whenever filters or pagination change
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(
        getDriverAllRidesThunk({
          status: selectedRideStatus,
          search: allRideSearch.trim(),
          page: pagination.currentPage,
          limit: pagination.limit,
        })
      );
    }, 350);

    return () => clearTimeout(timer);
  }, [
    dispatch,
    selectedRideStatus,
    allRideSearch,
    pagination.currentPage,
    pagination.limit,
  ]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        mt: 10,
        pb: 4,
      }}
    >
      <RideStatusFilters />

      <RideList />
      

      {/* <RidePagination /> */}
    </Box>
  );
};

export default MyRides;
