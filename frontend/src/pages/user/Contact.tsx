import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import rideBg from "../../assets/bgimg1.png";
import UserComplaint from "./UserComplaint";

const Contact = () => {
  return (
    <section
      className="relative w-full min-h-[560px] pt-24 bg-cover bg-center bg-no-repeat px-4 py-16 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${rideBg})`,
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-white/70" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Contact <span className="text-emerald-600">Us</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Have a question, suggestion, or need help with your journey?
            We'd love to hear from you.
          </p>
        </div>

        {/* Contact Card */}
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-slate-200 lg:grid-cols-5">

          {/* ================= LEFT CARD ================= */}
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 p-7 text-white sm:p-10 lg:col-span-2 lg:p-10">

            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-emerald-300/10 blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Let's talk
              </h3>

              <p className="mt-4 text-sm leading-6 text-emerald-50">
                We're here to help you make every journey easier, safer,
                and more connected.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-6">

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-emerald-200">
                      Email
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      sanchari@gmail.com
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-emerald-200">
                      Phone
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-emerald-200">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      Kolkata, India
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ================= RIGHT FORM ================= */}
          <div className="p-7 sm:p-10 lg:col-span-3 lg:p-12">

            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Send us a message
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the details below and we'll get back to you.
            </p>

            <form className="mt-7 space-y-5">

              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg sm:w-auto"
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

      <div className="relative mx-auto max-w-6xl">
   
  {/* Contact heading */}

  {/* Existing Contact Card */}
  {/* <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-slate-200 lg:grid-cols-5"> */}
    {/* Your existing contact content */}
  {/* </div> */}

  {/* Complaint section */}
  <UserComplaint />
</div>
    </section>
  );
};

export default Contact;