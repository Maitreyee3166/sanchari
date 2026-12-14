import leader1 from "../../../assets/leader1.jpg";
import leader2 from "../../../assets/leader2.jpg";
import leader3 from "../../../assets/leader3.jpg";

import { LiaLinkedin } from "react-icons/lia";
import { BsTwitter } from "react-icons/bs";

const Leader = () => {
  return (
    <section
          id="how"
          className="px-4 py-20 sm:px-6 lg:px-8 lg:py-20 bg-gradient-to-l from-[#FAFDFB] via-[#e8f3ee] to-[#e1efea]"
        >
          <div className="pointer-events-none absolute -left-30 top-320 h-[500px] w-[500px] rounded-full bg-emerald-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-0 top-330 h-[400px] w-[200px] rounded-full bg-amber-100/90 blur-3xl" />

          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mt-0 max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  Meet Our Experts
                </span>
              </div>

              <h2 className="mt-4 text-teal-950 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight">
                Our Leadership <span className="mt-4 text-teal-700">Team</span>
              </h2>

              <p className="mt-5 text-slate-600">
                Whether you're commuting to work, travelling to college, or
                exploring the city, Sanchari brings route discovery and ride
                booking together in one simple experience.
              </p>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div
                  className="relative h-80 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${leader1})` }}
                ></div>
                <div className="mt-4 text-center">
                  <h3 className="mt-1 text-xl font-bold">Ishita Chatterjee</h3>
                  <p>Founder</p>

                  <div className="mt-5 mb-5 flex justify-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <BsTwitter className="text-2xl text-teal-950" />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <LiaLinkedin className="text-2xl text-teal-950" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div
                  className="relative h-80 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${leader2})` }}
                ></div>
                <div className="mt-4 text-center">
                  <h3 className="mt-1 text-xl font-bold">Rohan Dutta</h3>
                  <p>Operations Lead</p>

                  <div className="mt-5 mb-5 flex justify-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <BsTwitter className="text-2xl text-teal-950" />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <LiaLinkedin className="text-2xl text-teal-950" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div
                  className="relative h-80 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${leader3})` }}
                ></div>
                <div className="mt-4 text-center">
                  <h3 className="mt-1 text-xl font-bold">Afreen Akter</h3>
                  <p>Head of Marketing</p>

                  <div className="mt-5 mb-5 flex justify-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <BsTwitter className="text-2xl text-teal-950" />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                      <LiaLinkedin className="text-2xl text-teal-950" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

  )
}

export default Leader;
