import { ArrowRight } from "lucide-react"

const RideCard = () => {
  return (
    <section id="about" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-6 py-14 text-white shadow-2xl sm:px-12 lg:px-20 lg:py-20">
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              {/* Content */}
              <div className="max-w-2xl text-center lg:text-left">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-white mr-4" />
                  Travel together
                  <span className="flex h-2 w-2 rounded-full bg-white mr-4 ml-3" />
                  Go further
                </span>

                <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Your journey is
                  <br />
                  <span className="text-emerald-100">better together.</span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-7 text-emerald-50 sm:text-lg">
                  Discover people travelling your way, connect with them, and
                  make every journey more meaningful with Sanchari.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-bold text-emerald-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-xl">
                    Find a ride
                    <ArrowRight size={18} />
                  </button>

                  <button className="rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20">
                    How it works
                  </button>
                </div>
              </div>

              {/* Journey Card */}
              <div className="mx-auto w-full max-w-sm lg:mx-0">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-xl backdrop-blur-md">
                  <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-500">
                        Your next journey
                      </span>

                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                        Sanchari
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-200 text-emerald-700">
                          <span className="flex h-2 w-2 rounded-full bg-white mr-4 ml-3" />
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">From</p>
                          <p className="font-bold">Your location</p>
                        </div>
                      </div>

                      <div className="ml-5 h-6 border-l-2 border-dashed border-emerald-400" />

                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-200 text-teal-700">
                          <span className="flex h-2 w-2 rounded-full bg-white pl-1" />
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">To</p>
                          <p className="font-bold">Your destination</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <span className="text-sm text-slate-500 text-center">
                        People travelling your way
                      </span>

                      <span className="font-bold text-emerald-600 pl-1">
                        Find →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default RideCard
