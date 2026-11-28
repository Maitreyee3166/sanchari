import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
  User,
  Users,
  WalletCards,
} from "lucide-react";

import user1 from "../../assets/user1.png";
import user2 from "../../assets/user2.png";
import user3 from "../../assets/user3.png";
import driver from "../../assets//driver.png";

import user from "../../services/json/user.json";

const Home = () => {
 
  return (
    <>
      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32 bg-gradient-to-br from-[#FAFDFB] via-[#dcf3e9] to-[#e0f8ed]">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-200/60 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-72 h-[400px] w-[400px] rounded-full bg-amber-100/90 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            {/* Left */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  Find people
                </span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  Book Ride
                </span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                  Travel together
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Your route.
                <br />
                <span className="text-emerald-600">Your people.</span>
                <br />
                Your ride.
              </h1>

              <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
                Find people travelling your way before you book. Connect with a
                co-traveller, share the journey, and then choose your ride.
              </p>

              {/* Search card */}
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

                <button className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-900 px-5 py-4 font-bold text-white transition">
                  <Search size={19} />
                  Find people on my route
                </button>
              </div>

              {/* Small trust points */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Verified users
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Flexible distance
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Easy booking
                </div>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 via-teal-900 to-slate-900 p-5 shadow-2xl">
                {/* Map */}
                <div className="relative h-[480px] overflow-hidden rounded-[2rem] bg-[#dfe9df]">
                  {/* Map pattern */}
                  <div className="absolute inset-0 opacity-40">
                    <div className="absolute left-[10%] top-0 h-full w-px rotate-[20deg] bg-white" />
                    <div className="absolute left-[35%] top-0 h-full w-px -rotate-[35deg] bg-white" />
                    <div className="absolute left-[65%] top-0 h-full w-px rotate-[55deg] bg-white" />
                    <div className="absolute left-0 top-[30%] h-px w-full rotate-[8deg] bg-white" />
                    <div className="absolute left-0 top-[65%] h-px w-full -rotate-[12deg] bg-white" />
                  </div>

                  {/* Main route */}
                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 500 480"
                    fill="none"
                  >
                    <path
                      d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
                      stroke="#d8fff0"
                      strokeWidth="32"
                      strokeLinecap="round"
                    />

                    <path
                      d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
                      stroke="#10a878"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />

                    <path
                      d="M70 410 C145 350 115 275 210 250 C300 226 290 155 420 90"
                      stroke="#d8fff0"
                      strokeWidth="3"
                      strokeDasharray="10 12"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="absolute bottom-[48px] left-[43px]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white  bg-emerald-600 shadow-xl">
                      <div className="h-3 w-3 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* Destination */}
                  <div className="absolute right-[48px] top-[57px]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-amber-500 shadow-xl">
                      <MapPin className="text-white" size={25} />
                    </div>
                  </div>

                  {/* Person 1 */}
                  <div className="absolute left-[145px] top-[238px] flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-3 py-2 shadow-xl">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                      <Users size={19} className="text-emerald-700" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Arpan</p>
                      <p className="text-[10px] text-emerald-600">Same route</p>
                    </div>
                  </div>

                  {/* Person 2 */}
                  <div className="absolute right-[75px] top-[175px] flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-3 py-2 shadow-xl">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                      <Users size={19} className="text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Priya</p>
                      <p className="text-[10px] text-emerald-600">
                        Same destination
                      </p>
                    </div>
                  </div>

                  {/* Floating search result */}
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          PEOPLE ON YOUR ROUTE
                        </p>
                        <p className="mt-1 font-bold text-slate-900">
                          travellers found
                        </p>
                      </div>

                      <div className="flex -space-x-2">
                        <div className="h-9 w-9 rounded-full border-2 border-white bg-emerald-400">
                          <img src={user1} alt="" className="h-8 w-10" />{" "}
                        </div>
                        <div className="h-9 w-9 rounded-full border-2 border-white bg-amber-400">
                          <img src={user2} alt="" className="h-8 w-10" />{" "}
                        </div>
                        <div className="h-9 w-9 rounded-full border-2 border-white bg-blue-400">
                          <img src={user3} alt="" className="h-8 w-10" />{" "}
                        </div>
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-bold text-white">
                          +3
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Users size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">ROUTE MATCH</p>
                    <p className="font-bold text-slate-900">Find your people</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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

        {/* Features */}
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

        {/* Become a driver */}
        <section
          id="captain"
          className="px-4 py-16 sm:px-6 lg:px-8 lg:py-10 bg-gradient-to-l from-[#cbf5d9] via-[#b6e8d2] to-[#c6cbc9]"
        >
          <div className="mx-auto max-w-7xl">
            <h1 className="pt-10 text-xl text-center font-extrabold uppercase tracking-[0.1em] text-emerald-700">
              Want to Become a Sanchari Captain
            </h1>
            <div className="flex items-center justify-center gap-8 p-10">
              {/* Driver Image */}
              <div className="flex-shrink-0">
                <img
                  src={driver}
                  alt="Sanchari Captain"
                  className="h-[280px] w-auto object-contain sm:h-[350px] lg:h-[450px]"
                />
              </div>

              {/* Content Card */}
              <div className="pt-10 w-[400px] h-[310px] rounded-2xl text-center bg-gradient-to-br from-emerald-600 via-teal-700 to-teal-800 p-6 text-white shadow-lg">
                <h1 className="text-3xl font-bold mt-3">Earn with Sanchari</h1>

                <p className="mt-5 text-sm leading-6 text-teal-50">
                  Become a Sanchari Captain. Ride when you want, work how you
                  want, and earn on your own terms.
                </p>

                <button className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-bold text-emerald-700 shadow-lg transition hover:bg-emerald-50"
                  >
            
                  Become a Captain
                  <span>
                    <ArrowRight />
                  </span>
                </button>

              </div>
            </div>
          </div>
        </section>

        {/* ride card */}
        <section id="about" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-6 py-14 text-white shadow-2xl sm:px-12 lg:px-20 lg:py-20">
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              {/* Content */}
              <div className="max-w-2xl text-center lg:text-left">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-white mr-4" />
                  Travel together
                  <span className="flex h-2 w-2 rounded-full bg-white mr-4 ml-3" />
                  Go further
                </span>

                <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Your journey is
                  <br />
                  <span className="text-emerald-100">better together.</span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-7 text-emerald-50 sm:text-lg">
                  Discover people travelling your way, connect with them, and
                  make every journey more meaningful with Sanchari.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-bold text-emerald-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-xl">
                    Find a ride
                    <ArrowRight size={18} />
                  </button>

                  <button className="rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20">
                    How it works
                  </button>
                </div>
              </div>

              {/* Journey Card */}
              <div className="mx-auto w-full max-w-sm lg:mx-0">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-xl backdrop-blur-md">
                  <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-500">
                        Your next journey
                      </span>

                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                        Sanchari
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-200 text-emerald-700">
                          <span className="flex h-2 w-2 rounded-full bg-white mr-4 ml-3" />
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">From</p>
                          <p className="font-bold">Your location</p>
                        </div>
                      </div>

                      <div className="ml-5 h-6 border-l-2 border-dashed border-emerald-400" />

                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-200 text-teal-700">
                          <span className="flex h-2 w-2 rounded-full bg-white pl-1" />
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">To</p>
                          <p className="font-bold">Your destination</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <span className="text-sm text-slate-500 text-center">
                        People travelling your way
                      </span>

                      <span className="font-bold text-emerald-600 pl-1">
                        Find →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
