import { CarFront, Phone, ShieldCheck, UserRound } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const DriverInfoSection = () => {
  const { selectedRide, rideType } = useAppSelector(
    (state) => state.ride.rideDialog
  );

  if (!selectedRide) return null;

  const driver = selectedRide.driver ?? selectedRide;

  const driverName = driver.name ?? "Driver";
  const driverImage = driver.image ?? driver.profileImage ?? "";

  const vehicle =
    rideType === "booked"
      ? selectedRide
      : selectedRide.driverApplication ?? selectedRide.vehicle ?? {};

  const vehicleName =
    vehicle.vehicleModel ??
    vehicle.model ??
    vehicle.vehicleType ??
    "Vehicle";

  const vehicleNumber = vehicle.vehicleNumber ?? "";

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
      {driverImage ? (
        <img
          src={driverImage}
          alt={driverName}
          className="h-16 w-16 rounded-2xl object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <UserRound size={30} />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-extrabold text-slate-900">
            {driverName}
          </h3>

          {driver.isVerified && (
            <ShieldCheck size={17} className="text-emerald-600" />
          )}
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Your ride partner
        </p>
<div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                  <Phone size={14} className="text-emerald-600" />

                  {driver?.phone || "Contact after confirmation"}
                </div>
        <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <CarFront size={15} />
          {vehicleName}
        </div>

        {vehicleNumber && (
          <p className="mt-1 text-xs text-slate-500">
            {vehicleNumber}
          </p>
        )}
      </div>
    </div>
  );
};

export default DriverInfoSection;