import {
  ChevronRight,
  Clock3,
  Navigation,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

import user from "../../../services/json/user.json";

const Features = () => {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-[#031F1B] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Main background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#061B2D] via-[#092C3B] to-[#063F3D]" />

      {/* Decorative glow effects */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[130px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-[140px]" />

      <div className="pointer-events-none absolute left-[45%] top-[20%] -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[110px]" />

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
        {/* Left content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur-md">
        
            Why Sanchari
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
            A smarter way
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              to move around.
            </span>
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-emerald-50/65">
            Whether you're travelling two kilometres or twenty, Sanchari
            helps you discover people whose journey connects with yours.
          </p>

          <div className="mt-10 space-y-7">
            {/* Feature 1 */}
            <div className="group flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300 transition-all duration-300 group-hover:border-emerald-300/50 group-hover:bg-emerald-400/20">
                <Users size={21} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  People-first matching
                </h3>
                <p className="mt-1 text-sm leading-6 text-emerald-50/60">
                  See who is going your way before committing to a ride.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-300/20 bg-teal-400/10 text-teal-300 transition-all duration-300 group-hover:border-teal-300/50 group-hover:bg-teal-400/20">
                <Clock3 size={21} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Flexible journeys
                </h3>
                <p className="mt-1 text-sm leading-6 text-emerald-50/60">
                  Match based on route and timing, not just destination.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300 transition-all duration-300 group-hover:border-cyan-300/50 group-hover:bg-cyan-400/20">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Built around trust
                </h3>
                <p className="mt-1 text-sm leading-6 text-emerald-50/60">
                  Profile and verification features help people travel with
                  greater confidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right feature card */}
        <div className="relative">
          {/* Card glow */}
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-400/20 to-teal-400/10 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-5">
            <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Route matches
                  </p>
                  <h3 className="mt-1 text-xl font-black sm:text-2xl">
                    Howrah → Salt Lake
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100">
                  <Navigation className="text-emerald-700" size={22} />
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {user.map((person) => (
                  <div
                    key={person.name}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 font-bold text-emerald-800">
                        <User size={20} />
                      </div>

                      <div>
                        <p className="font-bold text-slate-800">
                          {person.name}
                        </p>
                        <p className="text-xs font-medium text-emerald-600">
                          {person.distance}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm">
                      {person.time}
                    </span>
                  </div>
                ))}
              </div>

              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-950 to-teal-700 py-4 font-bold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
                View route matches
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;



// import {
//   ChevronRight,
//   Clock3,
//   Navigation,
//   ShieldCheck,
//   User,
//   Users,
//   ArrowUpRight,
// } from "lucide-react";

// import user from "../../../services/json/user.json";

// const Features = () => {
//   return (
//     <section
//       id="features"
//       className="relative isolate overflow-hidden bg-[#061B2D] px-4 py-20 text-white sm:px-6 lg:px-10 lg:py-28"
//     >
//       {/* Background */}
//       <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#061B2D] via-[#092C3B] to-[#063F3D]" />

//       {/* Ambient lights */}
//       <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full bg-emerald-500/15 blur-[130px]" />
//       <div className="pointer-events-none absolute -bottom-48 -right-32 -z-10 h-[600px] w-[600px] rounded-full bg-cyan-500/15 blur-[140px]" />
//       <div className="pointer-events-none absolute left-[45%] top-[15%] -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[110px]" />

//       {/* Background pattern */}
//       <div
//         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
//         style={{
//           backgroundImage:
//             "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
//           backgroundSize: "25px 25px",
//         }}
//       />

//       <div className="relative mx-auto grid max-w-[1450px] items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">

//         {/* Left content */}
//         <div>
//           <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-300 shadow-sm backdrop-blur-md">
//             <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px_#2DD4BF]" />
//             Why Sanchari
//           </span>

//           <h2 className="mt-7 text-4xl font-black leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
//             A smarter way
//             <br />
//             <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-sky-300 bg-clip-text text-transparent">
//               to move around.
//             </span>
//           </h2>

//           <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
//             Whether you're travelling two kilometres or twenty, Sanchari
//             helps you discover people whose journey connects with yours.
//             Share your route, make connections, and travel smarter.
//           </p>

//           {/* Features */}
//           <div className="mt-11 space-y-4">

//             {/* Feature 1 */}
//             <div className="group flex gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 transition-all duration-300 hover:border-emerald-400/30 hover:bg-white/[0.07] sm:p-5">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/20 to-teal-400/10 text-emerald-300 ring-1 ring-emerald-300/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-400/20">
//                 <Users size={22} />
//               </div>

//               <div>
//                 <h3 className="text-base font-bold text-white">
//                   People-first matching
//                 </h3>
//                 <p className="mt-2 text-sm leading-6 text-slate-400">
//                   See who is going your way before committing to a ride.
//                 </p>
//               </div>

//               <ArrowUpRight
//                 size={18}
//                 className="ml-auto shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-300"
//               />
//             </div>

//             {/* Feature 2 */}
//             <div className="group flex gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 transition-all duration-300 hover:border-teal-400/30 hover:bg-white/[0.07] sm:p-5">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/20 to-cyan-400/10 text-teal-300 ring-1 ring-teal-300/20 transition-all duration-300 group-hover:scale-105">
//                 <Clock3 size={22} />
//               </div>

//               <div>
//                 <h3 className="text-base font-bold text-white">
//                   Flexible journeys
//                 </h3>
//                 <p className="mt-2 text-sm leading-6 text-slate-400">
//                   Match based on route and timing, not just destination.
//                 </p>
//               </div>

//               <ArrowUpRight
//                 size={18}
//                 className="ml-auto shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-300"
//               />
//             </div>

//             {/* Feature 3 */}
//             <div className="group flex gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 transition-all duration-300 hover:border-sky-400/30 hover:bg-white/[0.07] sm:p-5">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-blue-400/10 text-sky-300 ring-1 ring-sky-300/20 transition-all duration-300 group-hover:scale-105">
//                 <ShieldCheck size={22} />
//               </div>

//               <div>
//                 <h3 className="text-base font-bold text-white">
//                   Built around trust
//                 </h3>
//                 <p className="mt-2 text-sm leading-6 text-slate-400">
//                   Profile and verification features help people travel with
//                   greater confidence.
//                 </p>
//               </div>

//               <ArrowUpRight
//                 size={18}
//                 className="ml-auto shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-300"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Right route card */}
//         <div className="relative mx-auto w-full max-w-[620px]">
//           {/* Glow */}
//           <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-400/20 via-teal-400/10 to-sky-400/20 blur-2xl" />

//           <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.07] p-3 shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-5">

//             {/* Inner card */}
//             <div className="rounded-[1.5rem] bg-[#F8FAFC] p-5 text-slate-900 sm:p-7">

//               {/* Card heading */}
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <span className="h-2 w-2 rounded-full bg-emerald-500" />
//                     <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
//                       Route matches
//                     </p>
//                   </div>

//                   <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#092D3A] sm:text-2xl">
//                     Howrah <span className="text-teal-600">→</span> Salt Lake
//                   </h3>
//                 </div>

//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-teal-700 shadow-sm">
//                   <Navigation size={23} />
//                 </div>
//               </div>

//               {/* Route indicator */}
//               <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3">
//                 <div className="flex items-center gap-2">
//                   <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
//                   <span className="text-xs font-semibold text-slate-600">
//                     Shared route
//                   </span>
//                 </div>
//                 <div className="h-px flex-1 border-t border-dashed border-emerald-300" />
//                 <span className="text-xs font-bold text-teal-700">
//                   Find your match
//                 </span>
//               </div>

//               {/* People list */}
//               <div className="mt-5 space-y-3">
//                 {user.map((person) => (
//                   <div
//                     key={person.name}
//                     className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md sm:p-4"
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-800 ring-2 ring-white shadow-sm">
//                         <User size={20} />
//                       </div>

//                       <div className="min-w-0">
//                         <p className="truncate font-bold text-slate-800">
//                           {person.name}
//                         </p>
//                         <p className="mt-1 text-xs font-medium text-emerald-600">
//                           {person.distance}
//                         </p>
//                       </div>
//                     </div>

//                     <span className="shrink-0 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600">
//                       {person.time}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               {/* Button */}
//               <button className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#075B58] to-[#0F766E] py-4 font-bold text-white shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-1 hover:from-[#064E46] hover:to-[#0D9488] hover:shadow-xl">
//                 View route matches
//                 <ChevronRight
//                   size={19}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </button>

//               <p className="mt-4 text-center text-xs text-slate-400">
//                 Find people travelling along your route.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;
