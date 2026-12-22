const RideHeader = () => {
  return (
    <div className="mb-10 max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-4 py-2 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Find people
              </span>

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Save Money
              </span>

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Travel Together
              </span>
            </div>

<h1 className="text-xs font-extrabold leading-[1.12] tracking-tight text-emerald-950 sm:text-6xl lg:text-[58px]">
          Book a Ride
          <span className="block bg-gradient-to-r from-emerald-800 to-teal-600 bg-clip-text text-transparent">
            Not Just a Seat
          </span>
         
        </h1>
            <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
              Connect with people travelling your way and book a comfortable
              shared ride with Sanchari.
            </p>
          </div>
  )
}

export default RideHeader;
