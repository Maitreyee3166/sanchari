import { Shield } from "lucide-react";
import Hero from "../../components/user/safety/Hero";
import WomanSafety from "../../components/user/safety/WomanSafety";
import SafetyTips from "../../components/user/safety/SafetyTips";
import Emergency from "../../components/user/safety/Emergency";

const Safety = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <Hero />

      {/* Safety Tips Section */}
      <SafetyTips />

      {/* Emergency Contacts Section */}
      <Emergency />

      {/* Safety Reminder */}
      <section className="bg-slate-900 px-6 py-12 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-emerald-900/60 to-teal-900/60 p-8 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-2xl font-extrabold text-white">
              Stay Alert, Stay Safe
            </h3>

            <p className="mt-2 text-sm leading-6 text-emerald-100">
              Your safety comes first. Stay aware, stay connected, and make
              every ride a safe one.
            </p>
          </div>

          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-3xl">
            <Shield className="text-amber-50" />
          </span>
        </div>
      </section>

      {/* Women's Safety Section */}
      <WomanSafety />

    </main>
  );
};

export default Safety;
