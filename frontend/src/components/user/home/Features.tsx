import { ChevronRight, Clock3, Navigation, ShieldCheck, User, Users } from 'lucide-react'
import user from "../../../services/json/user.json";

const Features = () => {
  return (
    <section
          id="features"
          className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xl font-bold uppercase tracking-[0.1em] text-emerald-400">
                Why Sanchari
              </span>

              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                A smarter way
                <br />
                to move around.
              </h2>

              <p className="mt-6 max-w-xl leading-7 text-slate-400">
                Whether you're travelling two kilometres or twenty, Sanchari
                helps you discover people whose journey connects with yours.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
                    <Users size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold">People-first matching</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      See who is going your way before committing to a ride.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold">Flexible journeys</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Match based on route and timing, not just destination.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold">Built around trust</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Profile and verification features help people travel with
                      greater confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature card */}
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="rounded-3xl bg-white p-6 text-slate-900">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Route matches
                    </p>
                    <h3 className="mt-1 text-2xl font-black">
                      Howrah → Salt Lake
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                    <Navigation className="text-emerald-600" size={22} />
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  {user.map((person) => (
                    <div
                      key={person.name}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700">
                          <User />
                        </div>

                        <div>
                          <p className="font-bold">{person.name}</p>
                          <p className="text-xs text-emerald-600">
                            {person.distance}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">
                        {person.time}
                      </span>
                    </div>
                  ))}
                </div>

                <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 py-4 font-bold text-white transition hover:bg-emerald-700">
                  View route matches
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Features;
