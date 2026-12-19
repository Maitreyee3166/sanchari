// import { ArrowRight, Car } from "lucide-react";

// const RideBottom = () => {
//   return (
//     <>
     
//       {/* ride card */}
//       <section id="about" className="px-3 py-3 sm:px-6 lg:px-4 lg:py-6">
//         <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-5 py-8 text-white shadow-xl sm:px-8 lg:px-12 lg:py-10">
//           {/* Decorative circles */}
//           <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
//           <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-emerald-300/10 blur-3xl" />

//           <div className="relative z-10 flex justify-center text-center">
//             <div className="max-w-xl">
//               {/* Badge */}
//               <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
//                 <span className="mr-2 h-1.5 w-1.5 rounded-full bg-white" />
//                 Travel together
//                 <span className="mx-2 h-1.5 w-1.5 rounded-full bg-white" />
//                 Go further
//               </span>

//               {/* Heading */}
//               <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
//                 Share your ride.
//                 <br />
//                 <span className="text-emerald-100">Cut your costs.</span>
//               </h2>

//               {/* Description */}
//               <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-emerald-50 sm:text-base">
//                 Discover people travelling your way, connect with them, and make
//                 every journey more meaningful with Sanchari.
//               </p>

//               {/* Buttons */}
//               <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
//                 <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-md transition duration-300 hover:-translate-y-1 hover:bg-emerald-50">
//                   Find a ride
//                   <ArrowRight size={16} />
//                 </button>

//                 <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20">
//                   Share your ride
//                   <ArrowRight size={16} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//        <div className="relative overflow-hidden bg-slate-950 py-16">
//         {/* Background glow */}
//         <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />

//         {/* Main CTA */}
//         <div className="relative mx-5 md:mx-20">
//           <div
//             className="
//         relative overflow-hidden rounded-[2rem]
//         border border-emerald-400/50
//         bg-gradient-to-r from-[#063b35] via-[#075c50] to-[#063b35]
//         p-6 
//         sm:p-8 lg:p-10
//       "
//           >
//             {/* Inner glow */}

//             <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">
//               {/* Car icon */}
//               <div
//                 className="
//             flex h-16 w-16 shrink-0 items-center justify-center
//             rounded-2xl bg-white text-emerald-600
           
//           "
//               >
//                 <Car size={32} strokeWidth={2.2} />
//               </div>

//               {/* Text */}
//               <div className="flex-1">
//                 <h3 className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
//                   Can't find the
//                   <span className="text-emerald-400 pl-2">right ride?</span>
//                 </h3>

//                 <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-100/80 sm:text-base">
//                   Create your own journey and let people travelling your way
//                   discover you.
//                 </p>
//               </div>

//               {/* Button */}
//               <button
//                 className="
//             group flex items-center justify-center gap-3
//             rounded-2xl bg-emerald-400
//             px-6 py-3.5
//             text-sm font-bold text-slate-950
//             shadow-[0_0_25px_rgba(52,211,153,0.25)]
//             transition-all duration-300
//             hover:-translate-y-1
//             hover:bg-emerald-300
//             hover:shadow-[0_0_35px_rgba(52,211,153,0.4)]
//             sm:ml-auto
//           "
//               >
//                 Offer a ride
//                 <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
//                   →
//                 </span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//     </>
//   );
// };

// export default RideBottom;



import { ArrowRight, Sparkles } from "lucide-react";

const RideBottom = () => {
  return (
    <>
      {/* Main Ride CTA */}
      <section
        id="about"
        className="relative isolate overflow-hidden px-3 py-8 sm:px-6 lg:px-4 lg:py-10"
      >
        {/* Section Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E5F4EF] via-[#F0F6FA] to-[#E3EDF5]" />

        {/* Cross Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #0F766E 1px, transparent 1px),
              linear-gradient(-45deg, #0F766E 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Background Glows */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-emerald-300/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-300/30 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="group relative overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#071F35] via-[#084C50] to-[#075B55] px-5 py-10 text-white shadow-[0_25px_60px_rgba(7,47,57,0.20)] sm:px-8 lg:px-12 lg:py-14">

            {/* Geometric Background Pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage: `
                  linear-gradient(45deg, rgba(255,255,255,0.5) 1px, transparent 1px),
                  linear-gradient(-45deg, rgba(255,255,255,0.5) 1px, transparent 1px)
                `,
                backgroundSize: "34px 34px",
              }}
            />

            {/* Aurora Effects */}
            <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-[100px]" />

            {/* Decorative Rings */}
            <div className="pointer-events-none absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-4 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full border border-cyan-200/10" />

            {/* Top Accent */}
            <div className="absolute left-10 right-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />

            <div className="relative z-10 flex justify-center text-center">
              <div className="max-w-xl">

                {/* Badge */}
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-emerald-100 backdrop-blur-lg">
                  <Sparkles size={14} className="text-cyan-300" />
                  TRAVEL TOGETHER
                  <span className="h-1 w-1 rounded-full bg-emerald-300" />
                  GO FURTHER
                </span>

                {/* Heading */}
                <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Share your ride.
                  <br />
                  <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                    Cut your costs.
                  </span>
                </h2>

                {/* Description */}
                <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">
                  Discover people travelling your way, connect with them, and
                  make every journey more meaningful with Sanchari.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-300 to-teal-200 px-6 py-3.5 text-sm font-extrabold text-[#073B36] shadow-[0_8px_25px_rgba(52,211,153,0.20)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(52,211,153,0.35)]">
                    Find a ride
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </button>

                  <button className="group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-white/20">
                    Share your ride
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Decorative Line */}
            <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
};

export default RideBottom;
