import {
  Eye,
  Target,
} from "lucide-react";

const Vision = () => {
  return (
    <section className="bg-teal-950 px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                WHAT DRIVES US
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-white md:text-4xl">
                Our Mission & Vision
              </h2>

              <p className="mt-3 text-white">
                Building a smarter and more connected travel experience.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Target size={38} className="text-emerald-600" />

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Our Mission
                </h3>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  To simplify everyday commuting by connecting people travelling
                  along similar routes and making shared rides more accessible,
                  convenient, and affordable.
                </p>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Eye size={38} className="text-teal-600" />

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Our Vision
                </h3>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  To create a connected travel community where finding
                  compatible travel companions becomes a natural and effortless
                  part of every journey.
                </p>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Vision
