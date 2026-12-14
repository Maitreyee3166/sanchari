import { useAppSelector } from "../../../hooks/useRedux";


const DriverDetails = () => {
  const { currentBooking } = useAppSelector(
    (state) => state.booking
  );

  if (!currentBooking) return null;

  // This assumes your API populates booking.driver.
  const driver = (currentBooking as any).driver;

  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-gray-800">
        Driver Details
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-gray-800">
            {driver?.name || "Driver details unavailable"}
          </p>

          <p className="text-sm text-gray-500">
            {driver?.phone || "Contact details unavailable"}
          </p>

          <p className="mt-1 text-sm text-emerald-700">
            {driver?.isVerified ? "Verified Driver" : "Driver"}
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
          Driver assigned
        </div>
      </div>
    </div>
  );
};

export default DriverDetails;