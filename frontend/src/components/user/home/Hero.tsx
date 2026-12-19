// import { CheckCircle2, MapPin, Users } from "lucide-react";
// import SearchCard from "./SearchCard";

// import user1 from "../../../assets/user1.png";
// import user2 from "../../../assets/user2.png";
// import user3 from "../../../assets/user3.png";

// const Hero = () => {
//   return (
//     <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32 bg-gradient-to-br from-[#FAFDFB] via-[#dcf3e9] to-[#e0f8ed]">
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-200/60 blur-3xl" />
//       <div className="pointer-events-none absolute -left-40 top-72 h-[400px] w-[400px] rounded-full bg-amber-100/90 blur-3xl" />

//       <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
//         {/* Left */}
//         <div>
//           <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
//             <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

//             <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
//               Find people
//             </span>
//             <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

//             <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
//               Book Ride
//             </span>
//             <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

//             <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
//               Travel together
//             </span>
//           </div>

//           <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
//             Your route.
//             <br />
//             <span className="text-emerald-600">Your people.</span>
//             <br />
//             Your ride.
//           </h1>

//           <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
//             Find people travelling your way before you book. Connect with a
//             co-traveller, share the journey, and then choose your ride.
//           </p>

//           {/* Search card */}
//           <SearchCard />

//           {/* Small trust points */}
//           <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <CheckCircle2 size={16} className="text-emerald-600" />
//               Verified users
//             </div>

//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <CheckCircle2 size={16} className="text-emerald-600" />
//               Flexible distance
//             </div>

//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <CheckCircle2 size={16} className="text-emerald-600" />
//               Easy booking
//             </div>
//           </div>
//         </div>

//         {/* Right visual */}
//         <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
//           <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 via-teal-900 to-slate-900 p-5 shadow-2xl">
//             {/* Map */}
//             <div className="relative h-[480px] overflow-hidden rounded-[2rem] bg-[#dfe9df]">
//               {/* Map pattern */}
//               <div className="absolute inset-0 opacity-40">
//                 <div className="absolute left-[10%] top-0 h-full w-px rotate-[20deg] bg-white" />
//                 <div className="absolute left-[35%] top-0 h-full w-px -rotate-[35deg] bg-white" />
//                 <div className="absolute left-[65%] top-0 h-full w-px rotate-[55deg] bg-white" />
//                 <div className="absolute left-0 top-[30%] h-px w-full rotate-[8deg] bg-white" />
//                 <div className="absolute left-0 top-[65%] h-px w-full -rotate-[12deg] bg-white" />
//               </div>

//               {/* Main route */}
//               <svg
//                 className="absolute inset-0 h-full w-full"
//                 viewBox="0 0 500 480"
//                 fill="none"
//               >
//                 <path
//                   d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
//                   stroke="#d8fff0"
//                   strokeWidth="32"
//                   strokeLinecap="round"
//                 />

//                 <path
//                   d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
//                   stroke="#10a878"
//                   strokeWidth="22"
//                   strokeLinecap="round"
//                 />

//                 <path
//                   d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
//                   stroke="#d8fff0"
//                   strokeWidth="3"
//                   strokeDasharray="10 12"
//                   strokeLinecap="round"
//                 />
//               </svg>

//               <div className="absolute bottom-[48px] left-[43px]">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white  bg-emerald-600 shadow-xl">
//                   <div className="h-3 w-3 rounded-full bg-white" />
//                 </div>
//               </div>

//               {/* Destination */}
//               <div className="absolute right-[48px] top-[57px]">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-amber-500 shadow-xl">
//                   <MapPin className="text-white" size={25} />
//                 </div>
//               </div>

//               {/* Person 1 */}
//               <div className="absolute left-[145px] top-[238px] flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-3 py-2 shadow-xl">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
//                   <Users size={19} className="text-emerald-700" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-slate-800">Arpan</p>
//                   <p className="text-[10px] text-emerald-600">Same route</p>
//                 </div>
//               </div>

//               {/* Person 2 */}
//               <div className="absolute right-[75px] top-[175px] flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-3 py-2 shadow-xl">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
//                   <Users size={19} className="text-amber-600" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-slate-800">Priya</p>
//                   <p className="text-[10px] text-emerald-600">
//                     Same destination
//                   </p>
//                 </div>
//               </div>

//               {/* Floating search result */}
//               <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-xs font-medium text-slate-400">
//                       PEOPLE ON YOUR ROUTE
//                     </p>
//                     <p className="mt-1 font-bold text-slate-900">
//                       travellers found
//                     </p>
//                   </div>

//                   <div className="flex -space-x-2">
//                     <div className="h-9 w-9 rounded-full border-2 border-white bg-emerald-400">
//                       <img src={user1} alt="" className="h-8 w-10" />{" "}
//                     </div>
//                     <div className="h-9 w-9 rounded-full border-2 border-white bg-amber-400">
//                       <img src={user2} alt="" className="h-8 w-10" />{" "}
//                     </div>
//                     <div className="h-9 w-9 rounded-full border-2 border-white bg-blue-400">
//                       <img src={user3} alt="" className="h-8 w-10" />{" "}
//                     </div>
//                     <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-bold text-white">
//                       +3
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Floating badge */}
//           <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
//                 <Users size={20} />
//               </div>

//               <div>
//                 <p className="text-xs text-slate-400">ROUTE MATCH</p>
//                 <p className="font-bold text-slate-900">Find your people</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import { ShieldCheck, Wallet, Zap } from "lucide-react";
import homeHero from "../../../assets/heroimg.png";
import SearchCard from "./SearchCard";

const Hero = () => {
  //  return (
  //   <section className="relative isolate min-h-screen overflow-hidden bg-emerald-950">

  //     {/* Background Video */}
  //     <video
  //       autoPlay
  //       muted
  //       loop
  //       playsInline
  //       className="absolute inset-0 -z-20 h-full w-full object-cover"
  //     >
  //       <source src={video} type="video/mp4" />
  //     </video>

  //     {/* Overlay */}
  //     <div className="absolute inset-0 -z-5 bg-gradient-to-r from-white/70 via-white/10"/>

  //     <div className="mx-auto grid min-h-screen max-w-[1440px] items-center gap-10 px-5 py-28 sm:px-8 lg:grid-cols-2 lg:px-12">

  //       {/* LEFT CONTENT */}
  //       <div className="relative z-10 max-w-[690px]">

  //         {/* Badge */}
  //         <div className="mb-7 inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-200 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-sm">

  //           <span className="h-2 w-2 rounded-full bg-teal-600" />

  //           <span className="text-xs font-bold uppercase tracking-wide text-emerald-950">
  //             Find People
  //           </span>

  //            <span className="h-2 w-2 rounded-full bg-teal-600" />
  //           <span className="text-xs font-bold uppercase tracking-wide text-emerald-950">
  //             Book Ride
  //           </span>

  //           <span className="h-2 w-2 rounded-full bg-teal-600" />
  //           <span className="text-xs font-bold uppercase tracking-wide text-emerald-950">
  //             Travel Together
  //           </span>
  //         </div>

  //         {/* Heading */}
  //         <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-emerald-950 sm:text-6xl lg:text-[72px]">
  //           Your route.
  //           <span className="block bg-gradient-to-r from-emerald-800 to-teal-600 bg-clip-text text-transparent">
  //             Your people.
  //           </span>
  //           Your ride.
  //         </h1>

  //         {/* Description */}
  //         <p className="mt-6 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
  //           Find people travelling your way, share the ride, and reach your
  //           destination together. Make every journey more affordable and
  //           meaningful with Sanchari.
  //         </p>

  //         {/* Search Card */}
  //         <div className="mt-8 max-w-[650px]">
  //           <SearchCard />
  //         </div>

  //         {/* Features */}
  //         <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">

  //           <div className="flex items-center gap-3">
  //             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
  //               <ShieldCheck size={23} />
  //             </div>

  //             <div>
  //               <p className="text-sm font-bold text-emerald-950">
  //                 Verified Drivers
  //               </p>
  //               <p className="text-xs text-slate-600">
  //                 Safe & Trusted
  //               </p>
  //             </div>
  //           </div>

  //           <div className="flex items-center gap-3">
  //             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
  //               <Wallet size={23} />
  //             </div>

  //             <div>
  //               <p className="text-sm font-bold text-emerald-950">
  //                 Affordable Travel
  //               </p>
  //               <p className="text-xs text-slate-600">
  //                 Save More
  //               </p>
  //             </div>
  //           </div>

  //           <div className="flex items-center gap-3">
  //             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
  //               <Zap size={23} />
  //             </div>

  //             <div>
  //               <p className="text-sm font-bold text-emerald-950">
  //                 Real-Time Updates
  //               </p>
  //               <p className="text-xs text-slate-600">
  //                 Stay Informed
  //               </p>
  //             </div>
  //           </div>

  //         </div>
  //       </div>

  //       {/* RIGHT SIDE - VIDEO VISUAL SPACE */}
  //       <div className="hidden lg:block" />

  //     </div>

  //     {/* Bottom Accent */}
  //     <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-emerald-950 via-emerald-700 to-teal-500" />

  //   </section>
  // );
  
  return (
    <section className="relative isolate min-h-[380px] overflow-hidden bg-[#F0FDFA]">
    {/* Background image */ }
    <div
    className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: `
      linear-gradient(
        to right,
        rgba(56, 189, 248, 0.35),
        transparent 90%
      ),
      url(${homeHero})
    `,
    }}
    />
  

  {/* White overlay for readable content */ }
  < div className = "absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/35 to-white/10" />

    <div className="mx-auto grid min-h-[350px] max-w-[1440px] items-center px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12">
      {/* LEFT CONTENT */}
      <div className="relative z-10 max-w-[690px]">
        {/* Badge */}
        <div className="mb-7 mt-13 inline-flex items-center gap-2 rounded-full border border-teal-700 bg-teal-50/90 px-5 py-2.5">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
            Find people
          </span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold leading-[1.05] uppercase tracking-wider text-emerald-900 sm:text-sm">
            Book Ride
          </span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold leading-[1.05] uppercase tracking-wider text-emerald-900 sm:text-sm">
            Travel together
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-xs font-extrabold leading-[1.12] tracking-tight text-emerald-950 sm:text-6xl lg:text-[62px]">
          Your route
          <span className="block bg-gradient-to-r from-emerald-800 to-teal-600 bg-clip-text text-transparent">
            Your people
          </span>
          Your ride
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-4xl text-base leading-8 text-slate-600 sm:text-lg">
          Find people travelling your way, share the ride, and reach your
          destination together. Make every journey more affordable and
          meaningful with Sanchari.
        </p>

        {/* Search Card */}
        <div>
          <SearchCard />
        </div>

        {/* Features */}
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Verified Drivers
              </p>
              <p className="text-xs text-slate-500">Safe & Trusted</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
              <Wallet size={23} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Affordable Travel
              </p>
              <p className="text-xs text-slate-500">Save More</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-emerald-800">
              <Zap size={23} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Real-Time Updates
              </p>
              <p className="text-xs text-slate-500">Stay Informed</p>
            </div>
          </div>
          </div>
        </div>

        {/* RIGHT SIDE SPACING
            The background image displays the car and city here. */}
        <div className="hidden lg:block" />
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-emerald-950 via-emerald-700 to-teal-500" />
    </section>
  ); 
};

export default Hero;
