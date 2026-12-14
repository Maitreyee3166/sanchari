
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  Divider,
  Chip,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  closeAdminRideDetails,
} from "../../../store/slice/adminRide.slice";

const RideDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { rides, selectedRideId } = useAppSelector(
    (state) => state.adminRide
  );

  const ride = rides.find(
    (item) => item._id === selectedRideId
  );

  const open = Boolean(selectedRideId && ride);

  const statusColor = {
    completed: "success",
    ongoing: "info",
    pending: "warning",
    cancelled: "error",
  } as const;

  if (!ride) return null;

  return (
    <Dialog
      open={open}
      onClose={() => dispatch(closeAdminRideDetails())}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Ride Details</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          <Stack
            sx={{direction: "row",
            justifyContent: "space-between",
            alignItems: "center"}}
          >
            <Typography sx={{fontWeight: 700}}>
              Booking ID: {ride.bookingId}
            </Typography>

            <Chip
              label={ride.status}
              color={statusColor[ride.status]}
              size="small"
            />
          </Stack>

          <Divider />

          <Typography sx={{fontWeight: 700}}>Passenger</Typography>
          <Typography>{ride.passenger.name}</Typography>
          <Typography color="text.secondary">
            {ride.passenger.email || "No email"}
          </Typography>

          <Divider />

          <Typography sx={{fontWeight: 700}}>Driver</Typography>
          <Typography>{ride.driver.name}</Typography>
          <Typography color="text.secondary">
            {ride.driver.email || "No email"}
          </Typography>

          <Divider />

          <Typography sx={{fontWeight: 700}}>Route</Typography>
          <Typography>Pickup: {ride.pickup}</Typography>
          <Typography>Destination: {ride.destination}</Typography>

          <Divider />

          <Typography>
            Fare: ₹{ride.fare.toLocaleString("en-IN")}
          </Typography>

          <Typography>
            Seats booked: {ride.seatsBooked ?? "N/A"}
          </Typography>

          <Typography>
            Departure:{" "}
            {ride.departureTime
              ? new Date(ride.departureTime).toLocaleString("en-IN")
              : "N/A"}
          </Typography>

          <Typography>
            Booking created:{" "}
            {new Date(ride.createdAt).toLocaleString("en-IN")}
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => dispatch(closeAdminRideDetails())}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RideDetailsDialog;
