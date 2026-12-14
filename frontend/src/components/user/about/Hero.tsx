import { Link } from "react-router-dom";
import rideBg from "../../../assets/bgimg1.png";

const Hero = () => {
  return (
    <section
          className="pt-30 relative w-full min-h-[560px] bg-cover bg-center"
          style={{
            backgroundImage: `url(${rideBg})`,
          }}
        >
          <div className="mx-auto max-w-6xl">
            {/* <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200 lg:grid-cols-2"> */}

            {/* LEFT - Contact Content */}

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

                <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Travel Together.
                  <br />
                  <span className="text-emerald-600">Go Further.</span>
                </h1>
                <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                    Our Story
                  </span>
                </div>

                <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
                  Every journey starts with a destination. Sanchari makes easier
                  to find people heading your way before you book the ride.
                </p>

                <div className="flex items-center gap-3 rounded-2xl px-3 py-5 transition">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                    <div className="mt-4 flex justify-center">
                      <ol className="text-xs flex gap-3 font-bold uppercase tracking-wider text-emerald-900 sm:text-sm">
                        <div className="mb-3 inline-flex items-center rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                          <li className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                            <Link to="/">Home</Link>
                          </li>
                        </div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-700 px-4 py-2">
                          <li className="text-xs font-bold uppercase tracking-wider text-emerald-50 sm:text-sm">
                            About Us
                          </li>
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
