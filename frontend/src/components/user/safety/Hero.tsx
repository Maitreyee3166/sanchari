import { ArrowUpRight } from "lucide-react";
import safetyHero from "../../../assets/safety-page.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative min-h-[560px] w-full bg-cover bg-center pt-30"
      style={{
        backgroundImage: `
          linear-gradient(
            to right,
            rgba(56, 189, 248, 0.35),
            transparent 70%
          ),
          url(${safetyHero})
        `,
      }}
    >
      <div>
        <div className="relative mx-auto grid ms: 30 items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                TRAVEL SMART
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                TRAVEL SAFE
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Travel together
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your Safety
              <br />
              <span className="text-emerald-600"> Our Priority </span>
            </h1>

            <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
              Explore the world with confidence. Follow our safety guidelines
              and make every journey memorable with Sanchari.
            </p>
            <div className="flex items-center gap-3 rounded-2xl px-3 py-5 transition">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                <div className="mt-4 flex justify-center">
                  <ol className="text-xs flex gap-3 font-bold uppercase tracking-wider text-emerald-900 sm:text-sm">
                    <div className="mb-3 inline-flex items-center rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                      <li className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                        <Link
                          to="#emergency"
                          className="inline-flex items-center gap-1"
                        >
                          Emergency Contacts
                          <ArrowUpRight size={16} />
                        </Link>
                      </li>
                    </div>
                  </ol>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 mb-16 sm:gap-8">
              <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                <strong className="text-2xl font-extrabold text-emerald-600">
                  24/7
                </strong>
                <span className="text-xs font-medium text-slate-500">
                  Stay Prepared
                </span>
              </div>

              <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                <strong className="text-2xl font-extrabold text-emerald-600">
                  5+
                </strong>
                <span className="text-xs font-medium text-slate-500">
                  Safety Essentials
                </span>
              </div>

              <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                <strong className="text-2xl font-extrabold text-emerald-600">
                  1
                </strong>
                <span className="text-xs font-medium text-slate-500">
                  Safer Journey
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
