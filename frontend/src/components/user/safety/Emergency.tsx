// import {
//   Ambulance,
//   ArrowUpRight,
//   Siren,
//   User,
// } from "lucide-react";

// import { Link } from "react-router-dom";

// // Emergency Contacts
// const emergencyContacts = [
//   { name: "Women Helpline", number: "181", icon: <User /> },
//   { name: "All-in-one Emergency", number: "112", icon: <Siren /> },
//   { name: "Police", number: "100", icon: <User /> },
//   { name: "Ambulance", number: "108", icon: <Ambulance /> },
// ];


// const Emergency = () => {
//   return (
//     <section
//         id="emergency"
//         className="bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-6 py-20 md:px-12 lg:px-20"
//       >
//         <div className="mx-auto max-w-5xl">
//           <div className="mb-12 text-center">
//             <span className="text-sm font-bold tracking-[3px] text-white">
//               HELP WHEN YOU NEED IT
//             </span>

//             <h2 className="mt-3 text-3xl font-extrabold text-teal-100 md:text-4xl">
//               Emergency Contacts
//             </h2>

//             <p className="mt-3 text-white">
//               Keep important emergency numbers accessible.
//             </p>
//           </div>

//           <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-lg shadow-emerald-900/5">
//             {emergencyContacts.map((contact, index) => (
//               <article
//                 key={contact.name}
//                 className="group flex flex-col gap-4 border-b border-slate-100 p-5 transition-colors duration-300 last:border-b-0 hover:bg-emerald-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-8"
//               >
//                 <div className="flex items-center gap-5">
//                   <span className="text-sm font-bold text-emerald-500">
//                     0{index + 1}
//                   </span>

//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl transition-colors group-hover:bg-emerald-200">
//                     {contact.icon}
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-slate-800">{contact.name}</h3>

//                     <p className="mt-1 text-sm text-slate-500">
//                       Emergency assistance
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between gap-4 pl-9 sm:pl-0">
//                   <strong className="text-lg font-extrabold tracking-wide text-emerald-700">
//                     {contact.number}
//                   </strong>

//                   <Link
//                     to={`tel:${contact.number}`}
//                     aria-label={`Call ${contact.name}`}
//                     className="flex gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 hover:shadow-md"
//                   >
//                     Call <ArrowUpRight />
//                   </Link>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>
//   )
// }

// export default Emergency;



import {
  Ambulance,
  ArrowUpRight,
  Siren,
  User,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";

import { Link } from "react-router-dom";

const emergencyContacts = [
  { name: "Women Helpline", number: "181", icon: User },
  { name: "All-in-one Emergency", number: "112", icon: Siren },
  { name: "Police", number: "100", icon: ShieldCheck },
  { name: "Ambulance", number: "108", icon: Ambulance },
];

const Emergency = () => {
  return (
    <section
      id="emergency"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#071B2D] via-[#0B3444] to-[#064E4A] px-6 py-10 md:px-12 lg:px-20"
    >
      {/* Background pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #67E8F9 1px, transparent 1px),
            linear-gradient(-45deg, #67E8F9 1px, transparent 1px)
          `,
          backgroundSize: "34px 34px",
        }}
      />

      {/* Decorative glows */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-5 py-2 text-xs font-bold tracking-[2px] text-emerald-200 shadow-lg shadow-emerald-950/20 backdrop-blur-md">
            
            HELP WHEN YOU NEED IT
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Emergency{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
              Contacts
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Your safety matters. Keep essential emergency numbers close
            whenever you travel with Sanchari.
          </p>
        </div>

        {/* Emergency panel */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
          {/* Panel decoration */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative space-y-3">
            {emergencyContacts.map((contact, index) => {
              const Icon = contact.icon;

              return (
                <article
                  key={contact.name}
                  className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.09] to-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.13] hover:shadow-xl hover:shadow-emerald-950/20 sm:flex-row sm:items-center sm:justify-between sm:px-7"
                >
                  {/* Hover accent */}
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-emerald-300 to-cyan-300 transition-all duration-500 group-hover:w-full" />

                  <div className="flex items-center gap-4">
                    <span className="w-7 text-xs font-bold tracking-widest text-emerald-300/70">
                      0{index + 1}
                    </span>

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/20 bg-gradient-to-br from-emerald-300/20 to-cyan-300/10 text-emerald-200 shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-200/40 group-hover:from-emerald-300/30 group-hover:to-cyan-300/20">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-emerald-200 sm:text-lg">
                        {contact.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        Emergency assistance
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pl-11 sm:pl-0">
                    <div>
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
                        Helpline
                      </p>
                      <strong className="text-2xl font-black tracking-wider text-white">
                        {contact.number}
                      </strong>
                    </div>

                    <Link
                      to={`tel:${contact.number}`}
                      aria-label={`Call ${contact.name}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-5 py-3 text-sm font-bold text-[#062D2C] shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1 hover:from-emerald-300 hover:to-cyan-300 hover:shadow-emerald-400/20 active:translate-y-0"
                    >
                      <PhoneCall size={16} />
                      Call
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom safety note */}
          <div className="relative mt-4 flex items-center gap-3 rounded-xl border border-emerald-200/10 bg-emerald-300/[0.07] px-5 py-4">
            <ShieldCheck className="shrink-0 text-emerald-300" size={21} />
            <p className="text-xs leading-5 text-slate-300 sm:text-sm">
              Save these numbers and contact the appropriate emergency service
              whenever you need immediate assistance.
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-7 text-center text-xs font-medium tracking-wide text-slate-400">
          <span className="text-emerald-300">SANCHARI</span> · Travel together,
          stay safe together.
        </p>
      </div>
    </section>
  );
};

export default Emergency;
