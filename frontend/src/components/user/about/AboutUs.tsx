import {
  Handshake,
  IndianRupee,
  PlantPot,
  Shield,
} from "lucide-react";

const AboutUs = () => {
  return (
    <section className="border-y border-slate-200 bg-gradient-to-br from-white via-emerald-50/40 to-white px-6 py-16 md:px-12 lg:px-20">
          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-7xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700  sm:text-sm">
                Who We Are
              </span>
            </div>

            <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-emerald-950 md:text-5xl">
             
              <span className="bg-gradient-to-r from-emerald-950 to-teal-600 bg-clip-text text-transparent">Making Every Journey More Connected.</span>
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              Sanchari is a ride-matching platform that helps people travelling
              along similar routes connect with each other before booking a
              ride. We believe shared journeys can make commuting more
              affordable, convenient, and connected.
            </p>
          </div>

          {/* Core Values */}
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-emerald-100 border border-emerald-100 bg-white sm:grid-cols-4 sm:divide-y-0">
            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl">
                <Handshake fill="yellow" size={40} />
              </span>
              <h3 className="text-lg font-bold text-slate-800">Connection</h3>
              <p className="text-sm leading-6 text-slate-500">
                Connect with people travelling your way.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl">
                <Shield size={40} fill="#38BDF8" color="#0284C7" />
              </span>
              <h3 className="text-lg font-bold text-slate-800">Safety</h3>
              <p className="text-sm leading-6 text-slate-500">
                Make informed connections before your ride.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl">
                <IndianRupee fill="yellow" size={40} />
              </span>
              <h3 className="text-lg font-bold text-slate-800">
                Affordability
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Make everyday travel more budget-friendly.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl">
                <PlantPot className="fill-green-500 text-green-600" size={40} />
              </span>
              <h3 className="text-lg font-bold text-slate-800">
                Sustainability
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Encourage shared journeys and better resource use.
              </p>
            </div>
          </div>
        </section>
  )
}

export default AboutUs
