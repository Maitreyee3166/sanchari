import { ArrowRight } from "lucide-react";
import driver from "../../../assets/driver.png";

const BecomeDriver = () => {
  return (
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
  )
}

export default BecomeDriver
