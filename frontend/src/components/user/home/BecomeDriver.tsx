import { ArrowRight, Clock3, Wallet } from "lucide-react";
import driver from "../../../assets/driver.png";

const BecomeDriver = () => {
  return (
    <section
      id="captain"
      className="relative isolate overflow-hidden px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-emerald-300/30 blur-[90px]" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-300/30 blur-[100px]" />
        <div className="absolute right-[35%] top-10 h-52 w-52 rounded-full bg-teal-200/30 blur-[80px]" />

        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(#0F766E 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1350px]">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800 shadow-sm">
        
            Drive with Sanchari
          </span>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#092D3A] sm:text-3xl lg:text-4xl">
            Want to Become a{" "}
            <span className="text-teal-700 pt-2">Sanchari Captain?</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
        </div>

        {/* Main content */}
        <div className="mt-10 grid items-center gap-8 rounded-[2rem] border border-white/70 bg-white/40 p-5 shadow-[0_20px_60px_-25px_rgba(8,47,73,0.2)] backdrop-blur-md sm:p-8 md:grid-cols-2 lg:gap-14 lg:p-10">

          {/* Driver image */}
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#CDEBE3] via-[#E5F3F1] to-[#D5E4F5] sm:min-h-[380px]">
            <div className="absolute h-64 w-64 rounded-full border border-white/60" />
            <div className="absolute h-48 w-48 rounded-full border border-white/60" />
            <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-teal-200/30 to-transparent" />

            <img
              src={driver}
              alt="Sanchari Captain"
              className="relative z-10 h-[290px] w-auto max-w-full object-contain drop-shadow-[0_18px_20px_rgba(15,47,60,0.18)] sm:h-[360px] lg:h-[420px]"
            />

            <div className="absolute bottom-5 left-5 z-20 rounded-xl border border-white/70 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md">
              <p className="text-xs font-medium text-slate-500">
                Your journey starts here
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#092D3A]">
                Drive • Connect • Earn
              </p>
            </div>
          </div>

          {/* Content card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061B2D] via-[#073B45] to-[#08766D] px-6 py-6 text-center text-white shadow-[0_25px_50px_-15px_rgba(2,44,34,0.4)] sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />

            <div className="relative">
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-100">
                Become a Captain
              </span>

              <h6 className="mt-2 text-4xl font-extrabold tracking-tight">
                Earn with
                <span className="block text-teal-300">Sanchari</span>
              </h6>

              {/* Benefits */}
              <div className="mt-8 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                  <Clock3 size={20} className="text-teal-300" />
                  <p className="mt-2 text-sm font-bold">Flexible Hours</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Choose when to ride
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                  <Wallet size={20} className="text-teal-300" />
                  <p className="mt-2 text-sm font-bold">Earn on Rides</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Earn on your terms
                  </p>
                </div>
              </div>

              <button className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#075B58] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-xl sm:w-auto">
                Become a Captain
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeDriver;
