export interface BookingRequestPayload {
  driverId: string;
   rideId?: string;
  pickupLocation: {
    address: string;
    type: "Point";
    coordinates: [number, number];
  };
  dropLocation: {
    address: string;
    type: string;
    coordinates: [number, number];
  };
  seatsRequested: number;
  fare: number;
}
