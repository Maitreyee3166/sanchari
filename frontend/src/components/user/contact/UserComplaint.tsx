import { AlertCircle, ArrowRight, Check, Upload } from "lucide-react";

const UserComplaint = () => {
  return (
    <>
      <div className="p-7 sm:p-10 lg:col-span-3 lg:p-12">
        <div className="grid lg:grid-cols-5">
          {/* Left Information */}
          <div className="rounded-l-[2rem] relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-900 p-8 text-white sm:p-10 lg:col-span-2">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

            <div className="relative z-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <AlertCircle size={28} className="text-emerald-300" />
              </div>

              <h3 className="mt-7 text-2xl font-black sm:text-3xl">
                We're Here to <span className="text-emerald-400">Listen.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Had an uncomfortable experience or faced an issue during your
                journey? Let us know. Your feedback helps us make Sanchari safer
                and better for everyone.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  "Report driver or passenger behaviour",
                  "Resolve payment and booking issues",
                  "Report ride cancellation problems",
                  "Share safety-related concerns",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
                      <Check size={14} className="text-emerald-400" />
                    </div>
                    <p className="text-sm text-slate-200">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-emerald-300">
                  Your voice matters!
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  Every complaint is important to us. Our support team will
                  review your submission.
                </p>
              </div>
            </div>
          </div>

          {/* Complaint Form */}
          <div className="bg-white p-7 sm:p-10 lg:col-span-3 lg:p-12 rounded-r-[2rem]">
            <h3 className="text-2xl font-bold text-slate-900">
              Submit a Complaint
            </h3>

            <p className="mt-2 text-sm text-slate-900">
              Please provide the details so we can investigate your issue.
            </p>

            <form className="mt-8 space-y-5">
              {/* User Role and Category */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    User Name
                  </label>
                  <input type="text" placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Complaint Category
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select category
                    </option>
                    <option>Driver Behaviour</option>
                    <option>Passenger Behaviour</option>
                    <option>Payment Issue</option>
                    <option>Booking Issue</option>
                    <option>Ride Cancellation</option>
                    <option>Safety Concern</option>
                    <option>Harassment</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {/* Ride ID */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Related Ride ID{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your ride ID"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Complaint Subject
                </label>
                <input
                  type="text"
                  placeholder="Briefly describe your issue"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Describe Your Complaint
                </label>
                <textarea
                  rows={5}
                  placeholder="Explain what happened..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Evidence Upload */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Attach Evidence{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 transition hover:border-emerald-400">
                  <Upload size={22} className="text-emerald-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Upload screenshots or images
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      PNG, JPG or PDF
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,application/pdf"
                    className="hidden"
                  />
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl
  bg-linear-to-r from-slate-900 via-emerald-950 to-teal-900
  px-6 py-4 text-sm font-bold text-white shadow-md
  transition duration-300 hover:-translate-y-0.5
  hover:from-emerald-800 hover:via-emerald-700 hover:to-teal-700
  hover:shadow-lg"
              >
                Submit Complaint
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-xs text-slate-400">
                Your complaint details will be handled confidentially.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserComplaint;
