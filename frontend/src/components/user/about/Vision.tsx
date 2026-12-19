import { Eye, Target } from "lucide-react";

const Vision = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#071525] px-6 py-15 md:px-12 lg:px-20">

      {/* Aurora Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main gradient lighting */}
        <div className="absolute -left-40 -top-52 h-[600px] w-[600px] rounded-full bg-emerald-500/20 blur-[130px]" />
        <div className="absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-blue-500/20 blur-[140px]" />
        <div className="absolute bottom-[-300px] left-[30%] h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[130px]" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* Orbital rings */}
        <div className="absolute -right-48 -top-64 h-[650px] w-[650px] rotate-12 rounded-full border border-cyan-300/10" />
        <div className="absolute -right-28 -top-44 h-[480px] w-[480px] rotate-12 rounded-full border border-emerald-300/10" />
        <div className="absolute -left-48 -bottom-80 h-[600px] w-[600px] rounded-full border border-teal-300/10" />

        </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/[0.06] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300 shadow-lg shadow-emerald-950/20 backdrop-blur-md">
              WHAT DRIVES US
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-5xl">
            Our Mission{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              & Vision
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Building a smarter and more connected travel experience.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-8 rounded-full bg-emerald-400/50" />
            <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_15px_rgba(45,212,191,0.4)]" />
            <span className="h-1 w-8 rounded-full bg-cyan-400/50" />
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Mission */}
          <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-100/70 bg-gradient-to-br from-[#F0FBF6] via-white to-[#E5F5F1] p-8 shadow-2xl shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-emerald-950/30 md:p-10">
            <div className="absolute -right-12 -top-3 h-30 w-40 rounded-full bg-emerald-200/40 blur-3xl transition-all duration-500 group-hover:bg-emerald-300/60" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/20 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
              <Target size={34} strokeWidth={1.8} />
            </div>

            <h3 className="relative mt-7 text-2xl font-extrabold text-[#123B35]">
              Our Mission
            </h3>

            <p className="relative mt-4 text-base leading-8 text-slate-600">
              To simplify everyday commuting by connecting people travelling
              along similar routes and making shared rides more accessible,
              convenient, and affordable.
            </p>

            <div className="relative mt-7 h-1 w-12 rounded-full bg-emerald-500 transition-all duration-500 group-hover:w-24" />
          </div>

          {/* Vision */}
          <div className="group relative overflow-hidden rounded-[2rem] border border-cyan-100/70 bg-gradient-to-br from-[#EFF9FC] via-white to-[#E7F1FA] p-8 shadow-2xl shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-cyan-950/20 md:p-10">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-200/40 blur-3xl transition-all duration-500 group-hover:bg-cyan-300/60" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-lg shadow-teal-600/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <Eye size={34} strokeWidth={1.8} />
            </div>

            <h3 className="relative mt-7 text-2xl font-extrabold text-[#123B4A]">
              Our Vision
            </h3>

            <p className="relative mt-4 text-base leading-8 text-slate-600">
              To create a connected travel community where finding compatible
              travel companions becomes a natural and effortless part of every
              journey.
            </p>

            <div className="relative mt-7 h-1 w-12 rounded-full bg-teal-500 transition-all duration-500 group-hover:w-24" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Vision;
