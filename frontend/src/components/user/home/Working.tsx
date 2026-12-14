import { ArrowRight, Search, Users } from 'lucide-react'
import React from 'react'

const Working = () => {
  return (
    <section
          id="how"
          className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28 bg-gradient-to-l from-[#FAFDFB] via-[#e8f3ee] to-[#e1efea]"
        >
          <div className="pointer-events-none absolute -left-30 top-290 h-[500px] w-[500px] rounded-full bg-emerald-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-0 top-272 h-[400px] w-[200px] rounded-full bg-amber-100/90 blur-3xl" />

          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xl font-bold uppercase tracking-[0.1em] text-emerald-600">
                How it works
              </span>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Don't book first.
                <br />
                <span className="text-emerald-600">
                  Find your people first.
                </span>
              </h2>

              <p className="mt-5 text-slate-600">
                Sanchari changes the way you book a ride. Discover who is
                travelling your way, connect with them, and then book.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {/* Step 1 */}
              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 font-black text-emerald-700">
                    01
                  </div>
                  <Search className="text-slate-300" size={28} />
                </div>

                <h3 className="mt-7 text-xl font-bold">Search your route</h3>

                <p className="mt-3 leading-6 text-slate-500">
                  Enter where you are and where you want to go. Sanchari looks
                  for people travelling in the same direction.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 font-black text-amber-700">
                    02
                  </div>
                  <Users className="text-slate-300" size={28} />
                </div>

                <h3 className="mt-7 text-xl font-bold">Find your companion</h3>

                <p className="mt-3 leading-6 text-slate-500">
                  See people whose routes overlap with yours. Check their
                  profile, route, timing, and distance before you decide.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 font-black text-blue-700">
                    03
                  </div>
                  <ArrowRight className="text-slate-300" size={28} />
                </div>

                <h3 className="mt-7 text-xl font-bold">Book your ride</h3>

                <p className="mt-3 leading-6 text-slate-500">
                  Once you find the right match, continue to book your ride and
                  start your journey together.
                </p>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Working;
