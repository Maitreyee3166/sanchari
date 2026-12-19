import { Navigation, ShieldCheck, Users, WalletCards } from "lucide-react";

import BecomeDriver from "../../components/user/home/BecomeDriver";
import Features from "../../components/user/home/Features";
import Working from "../../components/user/home/Working";
import Hero from "../../components/user/home/Hero";
const features = [
  { icon: Users, title: "Find co-travellers", subtitle: "Before booking" },
  {
    icon: Navigation,
    title: "Match your route",
    subtitle: "Short or long distance",
  },
  { icon: ShieldCheck, title: "Travel safely", subtitle: "Verified profiles" },
  { icon: WalletCards, title: "Book & go", subtitle: "Simple booking" },
];
const Home = () => {
  return (
    <>
      <main>
        {/* Hero */}
        <Hero />

        {/* Infinite Moving Feature Strip */}
        <section className="relative overflow-hidden border-y border-emerald-100 bg-white py-6">
          <div className="marquee-track flex w-max">
            {[...features, ...features, ...features].map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="flex min-w-[280px] items-center gap-4 px-10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-emerald-950">
                      {feature.title}
                    </p>
                    <p className="text-xs text-slate-500">{feature.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Bottom gradient line */}
          <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-emerald-950 via-emerald-700 to-teal-500" />
        </section>

        {/* How it works */}
        <Working />

        {/* Features */}
        <Features />

        {/* Become a driver */}
        <BecomeDriver />
      </main>
    </>
  );
};

export default Home;
