import leader1 from "../../../assets/leader1.jpg";
import leader2 from "../../../assets/leader2.jpg";
import leader3 from "../../../assets/leader3.jpg";

import { LiaLinkedin } from "react-icons/lia";
import { BsTwitter } from "react-icons/bs";

const Leader = () => {
  const leaders = [
    {
      image: leader1,
      name: "Ishita Chatterjee",
      role: "Founder",
    },
    {
      image: leader2,
      name: "Rohan Dutta",
      role: "Operations Lead",
    },
    {
      image: leader3,
      name: "Afreen Akter",
      role: "Head of Marketing",
    },
  ];

  return (
    <section
      id="how"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#DDF3EB] via-[#EDF4FA] to-[#E5EAF8] px-4 py-10 sm:px-6 lg:px-8 lg:py-10"
    >
      {/* Top Border */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
      <div className="absolute left-1/2 top-0 h-[3px] w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500 shadow-[0_0_18px_rgba(45,212,191,0.45)]" />

      {/* Background Aurora Effects */}
      <div className="pointer-events-none absolute -left-48 -top-32 h-[600px] w-[600px] rounded-full bg-emerald-300/35 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-sky-300/35 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-[-180px] left-[25%] h-[550px] w-[550px] rounded-full bg-teal-300/25 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-[-100px] right-[5%] h-[400px] w-[400px] rounded-full bg-violet-300/20 blur-[120px]" />

      {/* Decorative Orbital Rings */}
      <div className="pointer-events-none absolute -left-32 top-[25%] h-[420px] w-[420px] rounded-full border border-white/50" />

      <div className="pointer-events-none absolute -left-20 top-[29%] h-[320px] w-[320px] rounded-full border border-emerald-400/15" />

      <div className="pointer-events-none absolute -right-36 bottom-[8%] h-[480px] w-[480px] rounded-full border border-white/60" />

      <div className="pointer-events-none absolute -right-20 bottom-[14%] h-[340px] w-[340px] rounded-full border border-sky-400/15" />

      {/* Dot Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(#0F766E 0.8px, transparent 0.8px)",
          backgroundSize: "25px 25px",
        }}
      />

      {/* Floating Decorative Elements */}
      {/* <div className="pointer-events-none absolute left-[12%] top-[18%] h-3 w-3 rounded-full bg-emerald-400/60 shadow-[0_0_18px_rgba(16,185,129,0.5)]" />

      <div className="pointer-events-none absolute right-[15%] top-[32%] h-2 w-2 rounded-full bg-sky-500/50 shadow-[0_0_15px_rgba(14,165,233,0.5)]" />

      <div className="pointer-events-none absolute bottom-[18%] left-[18%] h-2.5 w-2.5 rounded-full bg-teal-400/50 shadow-[0_0_15px_rgba(45,212,191,0.5)]" /> */}

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/70 px-5 py-2.5 shadow-[0_5px_20px_rgba(15,118,110,0.07)] backdrop-blur-xl">
            
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-800 sm:text-sm">
              Meet Our Experts
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-[#102D3A] md:text-5xl">
            Our Leadership{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Team
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Whether you're commuting to work, travelling to college, or
            exploring the city, Sanchari brings route discovery and ride
            booking together in one simple experience.
          </p>

          {/* Heading Divider */}
          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-8 rounded-full bg-emerald-300" />
            <span className="h-1.5 w-14 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-[0_0_12px_rgba(20,184,166,0.3)]" />
            <span className="h-1 w-8 rounded-full bg-cyan-300" />
          </div>
        </div>

        {/* Leadership Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-2 shadow-[0_15px_45px_rgba(15,45,55,0.09)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-emerald-200 hover:bg-white hover:shadow-[0_25px_60px_rgba(15,118,110,0.18)]"
            >
              {/* Card Top Accent */}
              <div className="absolute left-8 right-8 top-0 z-10 h-[3px] rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Image */}
              <div className="relative h-80 overflow-hidden rounded-[1.5rem]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F2D]/75 via-transparent to-transparent opacity-70" />

          
                {/* Image Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 transition-transform duration-500 group-hover:scale-x-100" />
              </div>

              {/* Details */}
              <div className="px-5 pb-6 pt-5 text-center">
                <h3 className="text-xl font-extrabold text-[#123746] transition-colors duration-300 group-hover:text-emerald-700">
                  {leader.name}
                </h3>

                <p className="mt-2 text-sm font-semibold tracking-wide text-teal-700">
                  {leader.role}
                </p>

                <div className="mx-auto my-5 h-px w-16 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

                {/* Social Icons */}
                <div className="flex justify-center gap-3">
                  <a
                    href="#"
                    aria-label={`${leader.name} Twitter`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-sky-500 hover:text-white hover:shadow-lg hover:shadow-sky-500/20"
                  >
                    <BsTwitter className="text-xl" />
                  </a>

                  <a
                    href="#"
                    aria-label={`${leader.name} LinkedIn`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    <LiaLinkedin className="text-2xl" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leader;
