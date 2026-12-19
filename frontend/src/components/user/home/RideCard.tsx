import { ArrowRight, MapPin } from "lucide-react";

const RideCard = () => {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F8FAFC] px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-sky-100/70 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-100/70 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#071B35] via-[#0B3045] to-[#064E46] px-6 py-14 text-white shadow-[0_25px_70px_-20px_rgba(7,27,53,0.4)] sm:px-12 lg:px-20 lg:py-20">
        {/* Decorative background shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="absolute right-1/3 top-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
        </div>

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          {/* Content */}
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-3 rounded-full border border-teal-200/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-teal-50 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_#5EEAD4]" />
              Travel together
              <span className="h-1 w-1 rounded-full bg-white/50" />
              Go further
            </span>

            <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your journey is
              <br />
              <span className="bg-gradient-to-r from-teal-200 via-emerald-200 to-sky-200 bg-clip-text text-transparent">
                better together.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Discover people travelling your way, connect with them, and
              make every journey more meaningful with Sanchari.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <button className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-7 py-4 font-bold text-[#062B2A] shadow-lg shadow-emerald-950/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                Find a ride
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button className="rounded-xl border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-teal-200/40 hover:bg-white/15">
                How it works
              </button>
            </div>
          </div>

          {/* Journey Card */}
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-6 text-slate-800 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">
                    Your next journey
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    SANCHARI
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        PICKUP POINT
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        Your location
                      </p>
                    </div>
                  </div>

                  <div className="ml-5 h-8 border-l-2 border-dashed border-emerald-300" />

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        DROP POINT
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        Your destination
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-4">
                  <span className="text-sm font-semibold text-slate-600">
                    People travelling your way
                  </span>

                  <span className="font-extrabold text-emerald-700">
                    Find →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RideCard;
