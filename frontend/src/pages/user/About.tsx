import rideBg from "../../assets/bgimg1.png";
import leader1 from "../../assets/leader1.jpg";
import leader2 from "../../assets/leader2.jpg";
import leader3 from "../../assets/leader3.jpg";

import { LiaLinkedin } from "react-icons/lia";
import { BsTwitter } from "react-icons/bs";
import { Link, Route } from "react-router-dom";
import { ArrowRight, ChevronRight, Clock3, Eye, Handshake, IndianRupee, PlantPot, RouteIcon, Shield, ShieldCheck, Target, Users, Wallet } from "lucide-react";
import User from "../../services/json/user.json";

const aboutUs = [
                {
                  icon: <RouteIcon size={30} />,
                  title: "Smart Route Matching",
                  desc: "Find people travelling along routes similar to yours.",
                },
                {
                  icon: <Users size={30} />,
                  title: "Meaningful Connections",
                  desc: "Connect with fellow travellers before booking your ride.",
                },
                {
                  icon: <ShieldCheck size={30} />,
                  title: "Safety First",
                  desc: "Make informed travel decisions with available profile and ride details.",
                },
                {
                  icon: <Wallet size={30} />,
                  title: "Affordable Travel",
                  desc: "Discover shared travel opportunities that can help reduce commuting costs.",
                },
              ]

const About = () => {
  return (
    <>
      <main>
        <section
          className="pt-30 relative w-full min-h-[560px] bg-cover bg-center"
          style={{
            backgroundImage: `url(${rideBg})`,
          }}
        >
          <div className="mx-auto max-w-6xl">
            {/* <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200 lg:grid-cols-2"> */}

            {/* LEFT - Contact Content */}

            {/* Heading */}
            <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
              {/* Left */}
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                    About Sanchari
                  </span>
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-5xl font-bold leading-[1.05] uppercase tracking-wider text-emerald-900 sm:text-sm">
                    Building Trust Since <span>2026</span>
                  </span>
                </div>

                <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Travel Together.
                  <br />
                  <span className="text-emerald-600">Go Further.</span>
                </h1>
                <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                    Our Story
                  </span>
                </div>

                <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
                  Every journey starts with a destination. Sanchari makes easier
                  to find people heading your way before you book the ride.
                </p>

                <div className="flex items-center gap-3 rounded-2xl px-3 py-5 transition">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                    <div className="mt-4 flex justify-center">
                      <ol className="text-xs flex gap-3 font-bold uppercase tracking-wider text-emerald-900 sm:text-sm">
                        <div className="mb-3 inline-flex items-center rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
                          <li className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                            <Link to="/">Home</Link>
                          </li>
                        </div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-700 px-4 py-2">
                          <li className="text-xs font-bold uppercase tracking-wider text-emerald-50 sm:text-sm">
                            About Us
                          </li>
                        </div>
                      </ol>
                    </div>
                  </div>
                </div>

                <div className="ml-8 border-l border-dashed border-slate-300" />
              </div>
            </div>
          </div>
          {/* </div> */}
        </section>

        {/* Who We Are */}
        <section className="border-y border-slate-200 bg-gradient-to-br from-white via-emerald-50/40 to-white px-6 py-16 md:px-12 lg:px-20">

          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-7xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Who We Are
              </span>
            </div>

            <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Making Every Journey
              <span className="text-emerald-600"> More Connected.</span>
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              Sanchari is a ride-matching platform that helps people travelling
              along similar routes connect with each other before booking a ride.
              We believe shared journeys can make commuting more affordable,
              convenient, and connected.
            </p>
          </div>

          {/* Core Values */}
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-emerald-100 border border-emerald-100 bg-white sm:grid-cols-4 sm:divide-y-0">

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl"><Handshake fill="yellow" size={40} /></span>
              <h3 className="text-lg font-bold text-slate-800">
                Connection
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Connect with people travelling your way.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl"><Shield size={40} fill="#38BDF8" color="#0284C7" /></span>
              <h3 className="text-lg font-bold text-slate-800">
                Safety
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Make informed connections before your ride.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl"><IndianRupee fill="yellow" size={40} /></span>
              <h3 className="text-lg font-bold text-slate-800">
                Affordability
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Make everyday travel more budget-friendly.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center transition-colors hover:bg-emerald-50/70">
              <span className="text-3xl"><PlantPot className="fill-green-500 text-green-600" size={40} /></span>
              <h3 className="text-lg font-bold text-slate-800">
                Sustainability
              </h3>
              <p className="text-sm leading-6 text-slate-500">
                Encourage shared journeys and better resource use.
              </p>
            </div>

          </div>
        </section>

        {/* leader */}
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

        {/* Our Mission and Vision */}
        <section className="bg-teal-950 px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                WHAT DRIVES US
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-white md:text-4xl">
                Our Mission & Vision
              </h2>

              <p className="mt-3 text-white">
                Building a smarter and more connected travel experience.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Target size={38} className="text-emerald-600" />

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Our Mission
                </h3>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  To simplify everyday commuting by connecting people travelling
                  along similar routes and making shared rides more accessible,
                  convenient, and affordable.
                </p>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Eye size={38} className="text-teal-600" />

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Our Vision
                </h3>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  To create a connected travel community where finding compatible
                  travel companions becomes a natural and effortless part of
                  every journey.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Why Choose Sanchari */}
        <section className="bg-gradient-to-br from-slate-50 via-emerald-50/40 to-white px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                THE SANCHARI DIFFERENCE
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                Why Choose Sanchari?
              </h2>

              <p className="mt-3 text-slate-500">
                More than a ride, it's about finding the right travel connection.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {aboutUs.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/60"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    {item.icon}
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </article>
              ))} 
            </div> 
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
