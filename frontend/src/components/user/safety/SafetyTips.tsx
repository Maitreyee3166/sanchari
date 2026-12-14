import safetyTips from "../../../services/json/safetyTips";

const SafetyTips = () => {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-20 bg-gradient-to-l from-[#FAFDFB] via-[#e8f3ee] to-[#e1efea]">
        <div className="pointer-events-none absolute -left-30 top-220 h-[300px] w-[400px] rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-0 top-180 h-[300px] w-[200px] rounded-full bg-amber-100/90 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mt-0 max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                TRAVEL WITH CONFIDENCE
              </span>
            </div>

            <h2 className="mt-4 text-teal-900 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight">
              Smart Travel Safety Tips
            </h2>

            <p className="mt-5 text-slate-600">
              Small precautions can make a big difference.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {safetyTips.map((tip, index) => {
              const Icon = tip.icon;

              return (
                <article
                  key={tip.title}
                  className="group relative cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/60"
                >
                  <span className="absolute right-6 top-5 text-sm font-bold text-slate-300">
                    0{index + 1}
                  </span>

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-slate-800 transition-colors group-hover:text-emerald-700">
                    {tip.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-500">
                    {tip.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>
  )
}

export default SafetyTips
