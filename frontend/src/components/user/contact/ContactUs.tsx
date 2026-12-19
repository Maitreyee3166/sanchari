import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const ContactUs = () => {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 lg:py-2">

      {/* Cross pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #0F766E 1px, transparent 1px),
            linear-gradient(-45deg, #0F766E 1px, transparent 1px)
          `,
          backgroundSize: "34px 34px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-md">
          
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              We're here for you
            </span>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Contact{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Us
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Have a question, suggestion, or need help with your journey? We'd
            love to hear from you.
          </p>
        </div>

        {/* Contact Card */}
        <div className="grid overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 shadow-[0_25px_80px_rgba(15,65,60,0.14)] backdrop-blur-xl lg:grid-cols-5">

          {/* LEFT CARD */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#064E45] via-[#08766B] to-[#073B50] p-7 text-white sm:p-10 lg:col-span-2 lg:p-10">

            {/* Decorative pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: `
                  linear-gradient(45deg, white 1px, transparent 1px),
                  linear-gradient(-45deg, white 1px, transparent 1px)
                `,
                backgroundSize: "28px 28px",
              }}
            />

            {/* Glows */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

            {/* Rings */}
            <div className="pointer-events-none absolute -right-16 top-20 h-52 w-52 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 top-28 h-36 w-36 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-md">
                <Mail size={23} />
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl">
                Let's talk
              </h3>

              <p className="mt-4 text-sm leading-7 text-emerald-50/90">
                We're here to help you make every journey easier, safer, and
                more connected.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-5">

                {/* Email */}
                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-sm transition duration-300 hover:translate-x-1 hover:bg-white/[0.13]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-200 transition group-hover:bg-white/20">
                    <Mail size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-emerald-200">
                      Email
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-white">
                      sanchari@gmail.com
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-sm transition duration-300 hover:translate-x-1 hover:bg-white/[0.13]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-200 transition group-hover:bg-white/20">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-emerald-200">
                      Phone
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-sm transition duration-300 hover:translate-x-1 hover:bg-white/[0.13]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-200 transition group-hover:bg-white/20">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-emerald-200">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Kolkata, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/15 pt-5">
                <p className="text-xs font-medium tracking-wide text-emerald-100/70">
                  Sanchari — Travel together. Go further.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="relative bg-white/90 p-7 sm:p-10 lg:col-span-3 lg:p-12">

            {/* Subtle corner decoration */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-50 blur-2xl" />

            <div className="relative z-10">
              <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Send us a message
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Fill in the details below and we'll get back to you.
              </p>

              <form className="mt-8 space-y-5">

                {/* Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Your Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Subject
                  </label>

                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Message
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-700/30 active:translate-y-0 sm:w-auto"
                >
                  Send Message
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
