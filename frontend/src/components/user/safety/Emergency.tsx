import {
  Ambulance,
  ArrowUpRight,
  Siren,
  User,
} from "lucide-react";

import { Link } from "react-router-dom";

// Emergency Contacts
const emergencyContacts = [
  { name: "Women Helpline", number: "181", icon: <User /> },
  { name: "All-in-one Emergency", number: "112", icon: <Siren /> },
  { name: "Police", number: "100", icon: <User /> },
  { name: "Ambulance", number: "108", icon: <Ambulance /> },
];


const Emergency = () => {
  return (
    <section
        id="emergency"
        className="bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold tracking-[3px] text-white">
              HELP WHEN YOU NEED IT
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-teal-100 md:text-4xl">
              Emergency Contacts
            </h2>

            <p className="mt-3 text-white">
              Keep important emergency numbers accessible.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-lg shadow-emerald-900/5">
            {emergencyContacts.map((contact, index) => (
              <article
                key={contact.name}
                className="group flex flex-col gap-4 border-b border-slate-100 p-5 transition-colors duration-300 last:border-b-0 hover:bg-emerald-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              >
                <div className="flex items-center gap-5">
                  <span className="text-sm font-bold text-emerald-500">
                    0{index + 1}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl transition-colors group-hover:bg-emerald-200">
                    {contact.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">{contact.name}</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Emergency assistance
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pl-9 sm:pl-0">
                  <strong className="text-lg font-extrabold tracking-wide text-emerald-700">
                    {contact.number}
                  </strong>

                  <Link
                    to={`tel:${contact.number}`}
                    aria-label={`Call ${contact.name}`}
                    className="flex gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 hover:shadow-md"
                  >
                    Call <ArrowUpRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Emergency;
