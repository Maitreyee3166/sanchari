import { MapPin, Navigation, Search } from 'lucide-react'

const SearchCard = () => {
  return (
     <div className="mt-9 max-w-xl rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10">
                {/* From */}
                <div className="flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-slate-50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Navigation size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-400">FROM</p>
                    <input
                      type="text"
                      placeholder="Enter pickup location"
                      className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="ml-8 border-l border-dashed border-slate-300" />

                {/* To */}
                <div className="flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-slate-50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <MapPin size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-400">TO</p>
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <button className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-cyan-950 via-cyan-800 to-cyan-950 px-5 py-4 font-bold text-white transition">
                  <Search size={19} />
                  Find people on my route
                </button>
              </div>
  )
}

export default SearchCard
