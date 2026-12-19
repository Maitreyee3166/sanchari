import { aboutUs } from "../../services/json/user.json";
import Hero from "../../components/user/about/Hero";
import Leader from "../../components/user/about/Leader";
import Vision from "../../components/user/about/Vision";

const About = () => {
  return (
    <>
      <main>
        <Hero />

        {/* leader */}
        <Leader />

        {/* Our Mission and Vision */}
        <Vision />

        {/* Why Choose Sanchari */}

        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#E0F2EB] via-[#EDF5F8] to-[#DFEAF6] px-6 py-10 md:px-12 lg:px-20">
          {/* Geometric Cross Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage: `
        linear-gradient(45deg, #0F766E 1px, transparent 1px),
        linear-gradient(-45deg, #0F766E 1px, transparent 1px)
      `,
              backgroundSize: "32px 32px",
            }}
          />

          {/* Aurora Background Glows */}
          <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-300/30 blur-[130px]" />
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-cyan-300/25 blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-48 left-[35%] h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[130px]" />

          {/* Decorative Geometric Rings */}
          <div className="pointer-events-none absolute -left-28 top-[20%] h-80 w-80 rounded-full border border-emerald-500/15" />
          <div className="pointer-events-none absolute -left-16 top-[25%] h-56 w-56 rounded-full border border-teal-400/20" />
          <div className="pointer-events-none absolute -right-24 bottom-[10%] h-96 w-96 rounded-full border border-sky-400/20" />

          {/* Floating Decorative Shapes */}
          <div className="pointer-events-none absolute left-[12%] top-[15%] h-4 w-4 rotate-45 border-2 border-emerald-500/40" />
          <div className="pointer-events-none absolute right-[13%] top-[22%] h-3 w-3 rounded-full bg-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
          <div className="pointer-events-none absolute bottom-[15%] left-[20%] h-3 w-3 rotate-45 bg-teal-400/40" />
          <div className="pointer-events-none absolute bottom-[25%] right-[18%] h-2 w-2 rounded-full bg-emerald-500/50" />

          {/* Center Light Beam */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/80 to-transparent" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-16 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/75 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-800 shadow-[0_5px_20px_rgba(15,118,110,0.08)] backdrop-blur-xl">
                THE SANCHARI DIFFERENCE
              </span>

              <h2 className="mt-6 text-3xl font-black tracking-tight text-[#102B3A] md:text-4xl lg:text-5xl">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
                  Sanchari?
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                More than a ride, it's about finding the right travel
                connection. Travel smarter, safer, and together.
              </p>

              {/* Decorative Divider */}
              <div className="mx-auto mt-7 flex items-center justify-center gap-2">
                <span className="h-1 w-8 rounded-full bg-emerald-300" />
                <span className="h-1.5 w-14 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-[0_0_12px_rgba(20,184,166,0.3)]" />
                <span className="h-1 w-8 rounded-full bg-teal-300" />
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {aboutUs.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-3xl border border-white/90 bg-white/70 p-7 shadow-[0_12px_35px_rgba(15,45,55,0.07)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-emerald-200 hover:bg-white/95 hover:shadow-[0_25px_55px_rgba(15,118,110,0.16)]"
                  >
                    {/* Top Gradient Line */}
                    <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 transition-all duration-500 group-hover:w-full" />

                    {/* Corner Glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-200/30 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-teal-200/40" />

                    {/* Decorative Number */}
                    <span className="absolute right-5 top-4 select-none text-5xl font-black tracking-tight text-slate-200/70 transition-all duration-500 group-hover:text-emerald-100">
                      0{index + 1}
                    </span>

                    {/* Icon */}
                    <div className="relative mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-100/70 text-emerald-700 shadow-sm transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:border-emerald-500 group-hover:from-emerald-600 group-hover:to-teal-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-600/20">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <h3 className="relative mb-3 text-xl font-extrabold leading-snug text-[#173746] transition-colors duration-300 group-hover:text-emerald-700">
                      {item.title}
                    </h3>

                    <p className="relative text-sm leading-7 text-slate-600">
                      {item.desc}
                    </p>

                    {/* Bottom Accent */}
                    <div className="mt-7 flex items-center gap-2">
                      <span className="h-1 w-9 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500 group-hover:w-16" />
                      <span className="h-1 w-1 rounded-full bg-teal-300 transition-all duration-300 group-hover:w-2" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
