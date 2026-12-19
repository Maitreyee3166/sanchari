import rideBg from "../../../assets/bgimg1.png";

const Hero = () => {
  return (
    <section
      className="pt-30 relative w-full min-h-[660px] bg-cover bg-center"
      style={{
        backgroundImage: `url(${rideBg})`,
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200 lg:grid-cols-2"> */}
        {/* Heading */}
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                About Sanchari
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-5xl font-bold leading-[1.05] uppercase tracking-wider text-emerald-900 sm:text-sm">
                Building Trust Since <span>2026</span>
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-emerald-950 sm:text-5xl lg:text-[56px]">
              Travel Together
              <br />
              <span className="block bg-gradient-to-r from-emerald-800 to-teal-600 bg-clip-text text-transparent">Go Further</span>
            </h1>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">

              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-800 sm:text-sm">
                Our Story
              </span>

            </div>

            <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
              Every journey starts with a destination. Sanchari makes easier
              to find people heading your way before you book the ride.
            </p>

            <div className="flex items-center gap-3 rounded-2xl py-5 transition">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                <div className="mt-4 flex justify-center">
                  <ol className="text-xs flex gap-3 font-bold uppercase tracking-wider text-emerald-900 sm:text-sm">
                    <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-5 py-2.5 shadow-sm transition-all duration-300 hover:border-teal-400 hover:shadow-md">

                      <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-800 sm:text-sm">
                        Home
                      </span>
                    </div>
                    <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-5 py-2.5 shadow-sm transition-all duration-300 hover:border-teal-400 hover:shadow-md">

                      <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-800 sm:text-sm">
                        About Us
                      </span>
                    </div>
                  </ol>
                </div>
              </div>
            </div>

            <div className="ml-8 border-l border-dashed border-slate-300" />
          </div>
        </div>
      </div>
      </section>
  )
}

export default Hero
