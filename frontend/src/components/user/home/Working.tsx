import { ArrowRight, Search, Users } from "lucide-react";

const Working = () => {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Search your route",
      description:
        "Enter where you are and where you want to go. Sanchari looks for people travelling in the same direction.",
      color: "emerald",
    },
    {
      number: "02",
      icon: Users,
      title: "Find your companion",
      description:
        "See people whose routes overlap with yours. Check their profile, route, timing, and distance before you decide.",
      color: "amber",
    },
    {
      number: "03",
      icon: ArrowRight,
      title: "Book your ride",
      description:
        "Once you find the right match, continue to book your ride and start your journey together.",
      color: "teal",
    },
  ];

  return (
    <section
      id="how"
      className="relative isolate overflow-hidden bg-[#F3FAF7] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#F5FBF8] via-[#E8F5EF] to-[#E0F2EE]" />

      {/* Decorative glowing orbs */}
      <div className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-emerald-300/30 blur-[110px]" />
      <div className="absolute -right-32 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-teal-300/30 blur-[120px]" />
      <div className="absolute right-[25%] top-20 -z-10 h-64 w-64 rounded-full bg-amber-200/25 blur-[100px]" />

      {/* Subtle dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-2 opacity-[0.30]"
        style={{
          backgroundImage:
            "radial-gradient(#0F766E 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-5 py-2 text-sm font-bold uppercase tracking-[0.16em] text-emerald-700 shadow-sm backdrop-blur-md">
            How it works
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-emerald-950 sm:text-5xl">
            Don't book first.
            <br />
            <span className="bg-gradient-to-r from-emerald-700 via-teal-600 to-teal-500 bg-clip-text text-transparent">
              Find your people first.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Sanchari changes the way you book a ride. Discover who is
            travelling your way, connect with them, and then book and
            save on your journey.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-7 md:grid-cols-3">
          {/* Connecting line */}
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-[2px] bg-gradient-to-r from-emerald-300 via-teal-400 to-emerald-300 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            const iconStyles = {
              emerald: "bg-emerald-100 text-emerald-700",
              amber: "bg-amber-100 text-amber-700",
              teal: "bg-teal-100 text-teal-700",
            };

            return (
              <div
                key={step.number}
                className="group relative rounded-[28px] border border-white/80 bg-white/75 p-7 shadow-[0_12px_40px_rgba(15,76,60,0.07)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,76,60,0.13)]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${iconStyles[step.color as keyof typeof iconStyles]} shadow-sm ring-4 ring-white`}
                  >
                    <Icon size={25} />
                  </div>

                  <span className="text-5xl font-black tracking-tighter text-emerald-950/[0.07]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-emerald-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-teal-700 transition-all duration-300 group-hover:gap-3">
                  Step {index + 1}
                  <ArrowRight size={16} />
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-7 right-7 h-[3px] scale-x-0 rounded-full bg-gradient-to-r from-emerald-700 to-teal-500 transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Working;
