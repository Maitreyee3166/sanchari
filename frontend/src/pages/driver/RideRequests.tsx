import { useEffect } from "react";
import { Box } from "@mui/material";

import { useAppDispatch } from "../../hooks/useRedux";
import { driverRideRequestThunk } from "../../store/slice/driver.slice";
import PreferredRoute from "../../components/driver/rideRequests/PreferredRoute";
import RideRequestFilters from "../../components/driver/rideRequests/RideRequestFilters";
import RideRequestList from "../../components/driver/rideRequests/RideRequestList";

const RideRequests = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(driverRideRequestThunk());
  }, [dispatch]);

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", mt: "45px" }}>
      <PreferredRoute />

      <RideRequestFilters />

      <RideRequestList />
    </Box>
  );
};

export default RideRequests;
