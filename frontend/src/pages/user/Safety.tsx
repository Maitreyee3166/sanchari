
import { Link } from "react-router-dom";

import safetyHero from "../../assets/safety-page.png";
import {
  Ambulance,
  ArrowUpRight,
  Car,
  Globe,
  Heart,
  MapPin,
  Phone,
  Shield,
  Siren,
  User,
} from "lucide-react";

// Safety Tips
const safetyTips = [
  {
    icon: <User />,
    title: "Verify Your Routemate",
    description:
      "Check your routemate's profile and ride details before connecting or starting your journey.",
  },
  {
    icon: <MapPin />,
    title: "Share Your Live Location",
    description:
      "Share your live ride location with trusted friends or family so they can track your journey.",
  },
  {
    icon: <Car />,
    title: "Verify Ride Details",
    description:
      "Confirm the vehicle number, driver details, and pickup location before getting into the vehicle.",
  },
  {
    icon: <Phone />,
    title: "Stay Connected",
    description:
      "Keep your phone charged and maintain communication with your trusted contacts during the ride.",
  },
  {
    icon: <Shield />,
    title: "Protect Your Belongings",
    description:
      "Keep your valuables secure and avoid sharing sensitive personal or financial information.",
  },
  {
    icon: <Siren />,
    title: "Know Emergency Contacts",
    description:
      "Keep emergency numbers handy and contact the appropriate authorities if you feel unsafe.",
  },
];

// Emergency Contacts
const emergencyContacts = [
  { name: "Women Helpline", number: "181", icon: <User /> },
  { name: "All-in-one Emergency", number: "112", icon: <Siren /> },
  { name: "Police", number: "100", icon: <User /> },
  { name: "Ambulance", number: "108", icon: <Ambulance /> },
];

// Travel Checklist
const checklist = [
  "Carry valid ID and travel documents.",
  "Charge your phone and carry a power bank.",
  "Save emergency contacts on your phone.",
  "Choose verified hotels and transport.",
  "Share your itinerary with someone you trust.",
];

const Safety = () => {
  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative min-h-[560px] w-full bg-cover bg-center pt-30"
        style={{
          backgroundImage: `
      linear-gradient(
        to right,
        rgba(56, 189, 248, 0.35),
        transparent 70%
      ),
      url(${safetyHero})
    `,
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  TRAVEL SMART
                </span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  TRAVEL SAFE
                </span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  Travel together
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Your Safety
                <br />
                <span className="text-emerald-600"> Our Priority </span>
              </h1>

              <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
                Explore the world with confidence. Follow our safety guidelines
                and make every journey memorable with Sanchari.
              </p>
              <div className="flex items-center gap-3 rounded-2xl px-3 py-5 transition">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  <div className="mt-4 flex justify-center">
                    <ol className="text-xs flex gap-3 font-bold uppercase tracking-wider text-emerald-900 sm:text-sm">
                      <div className="mb-3 inline-flex items-center rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                        <li className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                          <Link
                            to="#emergency"
                            className="inline-flex items-center gap-1"
                          >
                            Emergency Contacts
                            <ArrowUpRight size={16} />
                          </Link>
                        </li>
                      </div>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 mb-16 sm:gap-8">
                <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                  <strong className="text-2xl font-extrabold text-emerald-600">
                    24/7
                  </strong>
                  <span className="text-xs font-medium text-slate-500">
                    Stay Prepared
                  </span>
                </div>

                <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                  <strong className="text-2xl font-extrabold text-emerald-600">
                    5+
                  </strong>
                  <span className="text-xs font-medium text-slate-500">
                    Safety Essentials
                  </span>
                </div>

                <div className="flex flex-col gap-1 rounded-xl border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm">
                  <strong className="text-2xl font-extrabold text-emerald-600">
                    1
                  </strong>
                  <span className="text-xs font-medium text-slate-500">
                    Safer Journey
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Tips Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-20 bg-gradient-to-l from-[#FAFDFB] via-[#e8f3ee] to-[#e1efea]">
        <div className="pointer-events-none absolute -left-30 top-220 h-[300px] w-[400px] rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-0 top-180 h-[300px] w-[200px] rounded-full bg-amber-100/90 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mt-0 max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                TRAVEL WITH CONFIDENCE
              </span>
            </div>

            <h2 className="mt-4 text-teal-900 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight">
              Smart Travel Safety Tips
            </h2>

            <p className="mt-5 text-slate-600">
              Small precautions can make a big difference.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {safetyTips.map((tip, index) => (
              <article
                key={tip.title}
                className="group relative cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/60"
              >
                <span className="absolute right-6 top-5 text-sm font-bold text-slate-300">
                  0{index + 1}
                </span>

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                  {tip.icon}
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-800 transition-colors group-hover:text-emerald-700">
                  {tip.title}
                </h3>

                <p className="text-sm leading-7 text-slate-500">
                  {tip.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts Section */}
      <section
        id="emergency"
        className="bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold tracking-[3px] text-white">
              HELP WHEN YOU NEED IT
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-teal-100 md:text-4xl">
              Emergency Contacts
            </h2>

            <p className="mt-3 text-white">
              Keep important emergency numbers accessible.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-lg shadow-emerald-900/5">
            {emergencyContacts.map((contact, index) => (
              <article
                key={contact.name}
                className="group flex flex-col gap-4 border-b border-slate-100 p-5 transition-colors duration-300 last:border-b-0 hover:bg-emerald-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              >
                <div className="flex items-center gap-5">
                  <span className="text-sm font-bold text-emerald-500">
                    0{index + 1}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl transition-colors group-hover:bg-emerald-200">
                    {contact.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">{contact.name}</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Emergency assistance
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pl-9 sm:pl-0">
                  <strong className="text-lg font-extrabold tracking-wide text-emerald-700">
                    {contact.number}
                  </strong>

                  <Link
                    to={`tel:${contact.number}`}
                    aria-label={`Call ${contact.name}`}
                    className="flex gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 hover:shadow-md"
                  >
                    Call <ArrowUpRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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
            <Shield className="text-amber-50"/>
          </span>
        </div>
      </section>

      {/* Women's Safety Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-200 via-white to-emerald-50 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Women's Safety Content */}
          <div className="rounded-3xl border border-purple-100 bg-white p-7 shadow-lg shadow-purple-100/50 md:p-10">
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
              <Heart size={28} color="#A855F7" fill="#A855F7" />
            </span>

            <span className="text-xs font-bold tracking-[3px] text-purple-600">
              SPECIAL TRAVEL GUIDE
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Women's Travel Safety
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Every traveller deserves to feel safe, confident, and comfortable
              throughout the journey.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                "Choose well-reviewed accommodation.",
                "Verify your driver and transport details.",
                "Share your location privately with trusted people.",
                "Move to a safe public place if you feel threatened.",
                "Contact emergency services when necessary.",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Illustration */}
          <div className="relative flex min-h-[400px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 via-teal-50 to-purple-100 p-8 text-center">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-purple-200/40 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-emerald-200/50 blur-3xl" />

            <div className="relative mt-8 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white/80 text-6xl shadow-xl shadow-emerald-200/50">
              <Shield size={40}/>
            </div>

            <h3 className="relative mt-8 text-xl font-extrabold text-slate-800">
              Your Journey. Your Freedom.
            </h3>

            <p className="relative mt-2 text-sm font-medium text-emerald-700">
              Your Safety Matters.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Safety;
