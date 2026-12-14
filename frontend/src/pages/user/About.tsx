import { aboutUs } from "../../services/json/user.json";
import Hero from "../../components/user/about/Hero";
import Leader from "../../components/user/about/Leader";
import Vision from "../../components/user/about/Vision";
import AboutUs from "../../components/user/about/AboutUs";

const About = () => {
  return (
    <>
      <main>
        <Hero />

        {/* Who We Are */}
        <AboutUs />

        {/* leader */}
        <Leader />

        {/* Our Mission and Vision */}
        <Vision />

        {/* Why Choose Sanchari */}
        ```tsx
<section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/50 to-white px-6 py-20 md:px-12 lg:px-20">
  {/* Decorative Background */}
  <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
  <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-teal-200/20 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="mb-14 text-center">
      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
        THE SANCHARI DIFFERENCE
      </span>

      <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
        Why Choose{" "}
        <span className="text-emerald-600">Sanchari?</span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
        More than a ride, it's about finding the right travel
        connection. Travel smarter, safer, and together.
      </p>

      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-emerald-500" />
    </div>

    {/* Feature Cards */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {aboutUs.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10"
          >
            {/* Decorative Number */}
            <span className="absolute right-5 top-4 text-5xl font-black text-slate-100 transition-colors duration-300 group-hover:text-emerald-50">
              0{index + 1}
            </span>

            {/* Icon */}
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:rotate-3">
              <Icon size={30} strokeWidth={1.8} />
            </div>

            {/* Content */}
            <h3 className="mb-3 text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-emerald-700">
              {item.title}
            </h3>

            <p className="text-sm leading-7 text-slate-500">
              {item.desc}
            </p>

            {/* Bottom Accent */}
            <div className="mt-6 h-1 w-10 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
          </div>
        );
      })}
    </div>
  </div>
</section>
```
      </main>
    </>
  );
};

export default About;
