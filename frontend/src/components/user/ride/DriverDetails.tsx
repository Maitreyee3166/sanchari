import { CheckCircle, Phone } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";


const DriverDetails = () => {
  const { currentBooking } = useAppSelector(
    (state) => state.booking
  );

  if (!currentBooking) return null;

  // This assumes your API populates booking.driver.
  const driver = (currentBooking as any).driver;

  
return (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          Driver Details
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Your ride is assigned to this driver
        </p>
      </div>

      <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
        Assigned
      </span>
    </div>

    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-xl font-bold text-emerald-700">
          {driver?.name?.charAt(0)?.toUpperCase() || "D"}
        </div>

        <div className="min-w-0">
          <p className="truncate text-base font-bold text-slate-800">
            {driver?.name || "Driver details unavailable"}
          </p>

          <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <Phone size={14} />
            <span>
              {driver?.phone || "Contact details unavailable"}
            </span>
          </div>

          <div className="mt-2">
            {driver?.isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle size={13} />
                Verified Driver
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                Driver
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
        <CheckCircle size={18} className="text-emerald-600" />
        <div>
          <p className="text-sm font-semibold text-emerald-800">
            Driver Assigned
          </p>
          <p className="text-xs text-emerald-600">
            Ready for your journey
          </p>
        </div>
      </div>
    </div>
  </div>
);

};

export default DriverDetails;