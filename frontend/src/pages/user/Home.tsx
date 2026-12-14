import { Navigation, ShieldCheck, Users, WalletCards } from "lucide-react";

import RideCard from "../../components/user/home/RideCard";
import BecomeDriver from "../../components/user/home/BecomeDriver";
import Features from "../../components/user/home/Features";
import Working from "../../components/user/home/Working";
import Hero from "../../components/user/home/Hero";

const Home = () => {
  return (
    <>
      <main>
        {/* Hero */}
        <Hero />

        {/* Feature strip */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 sm:grid-cols-4">
            <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
              <Users className="text-emerald-600" size={23} />
              <p className="text-sm font-bold text-slate-900">
                Find co-travellers
              </p>
              <p className="hidden text-xs text-slate-500 sm:block">
                Before booking
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
              <Navigation className="text-emerald-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Same route</p>
              <p className="hidden text-xs text-slate-500 sm:block">
                Short or long distance
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
              <ShieldCheck className="text-emerald-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Safer travel</p>
              <p className="hidden text-xs text-slate-500 sm:block">
                Verified profiles
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
              <WalletCards className="text-emerald-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Simple booking</p>
              <p className="hidden text-xs text-slate-500 sm:block">
                Choose after matching
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <Working />

        {/* Features */}

        <Features />
        {/* Become a driver */}
        <BecomeDriver />

        {/* ride card */}
        <RideCard />
      </main>
    </>
  );
};

export default Home;
