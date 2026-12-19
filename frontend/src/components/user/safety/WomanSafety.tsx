import { Heart, Shield } from 'lucide-react'

const WomanSafety = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-200 via-white to-emerald-50 px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Women's Safety Content */}
          <div className="rounded-3xl border border-purple-100 bg-white p-7 shadow-lg shadow-purple-100/50 md:p-10">
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
              <Heart size={28} color="#A855F7" fill="#A855F7" />
            </span>

            <span className="text-xs font-bold tracking-[3px] text-purple-600">
              SPECIAL TRAVEL GUIDE
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Women's Travel Safety
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Every traveller deserves to feel safe, confident, and comfortable
              throughout the journey.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                "Choose well-reviewed accommodation.",
                "Verify your driver and transport details.",
                "Share your location privately with trusted people.",
                "Move to a safe public place if you feel threatened.",
                "Contact emergency services when necessary.",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Illustration */}
          <div className="relative flex min-h-[400px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 via-teal-50 to-purple-100 p-8 text-center">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-purple-200/40 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-emerald-200/50 blur-3xl" />

            <div className="relative mt-8 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white/80 text-6xl shadow-xl shadow-emerald-200/50">
              <Shield size={40} />
            </div>

            <h3 className="relative mt-8 text-xl font-extrabold text-slate-800">
              Your Journey. Your Freedom.
            </h3>

            <p className="relative mt-2 text-sm font-medium text-emerald-700">
              Your Safety Matters.
            </p>
          </div>
        </div>
      </section>
  )
}

export default WomanSafety
