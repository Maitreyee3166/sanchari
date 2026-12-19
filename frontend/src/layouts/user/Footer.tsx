import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Headphones,
  Link as LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  Users,
  CarFront,
  UserRound,
} from "lucide-react";

import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-[#061B2D] via-[#092D3A] to-[#064E46] px-5 pt-16 text-white sm:px-8 lg:px-12 lg:pt-10">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-[100px]" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-400/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:pb-16">

          {/* Brand information */}
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-3xl font-black text-[#062B2A] shadow-lg">
                S
              </div>

              <span className="text-3xl font-extrabold tracking-tight">
                Sanchari
              </span>
            </div>

            <p className="mt-6 max-w-xs text-center text-sm leading-7 text-slate-300 sm:text-left">
              Sanchari makes everyday travel easier by connecting people
              travelling in the same direction. Share rides, save money,
              and make every journey meaningful.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link
                to="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-teal-200 transition hover:-translate-y-1 hover:bg-teal-400/20"
              >
                <FaFacebook size={18} />
              </Link>

              <Link
                to="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-teal-200 transition hover:-translate-y-1 hover:bg-teal-400/20"
              >
                <BsInstagram size={18} />
              </Link>

              <Link
                to="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-teal-200 transition hover:-translate-y-1 hover:bg-teal-400/20"
              >
                <BsYoutube size={20} />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div>
            <div className="mb-7 flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <LinkIcon size={20} />
                </div>
                <h3 className="text-xl font-bold">Explore</h3>
              </div>
              <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-teal-300 to-emerald-500" />
            </div>

            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "Find a Ride", path: "/ride" },
                { name: "About Sanchari", path: "/about" },
                { name: "How It Works", path: "/#how" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-sm text-slate-300 transition hover:translate-x-1 hover:text-teal-200"
                  >
                    <ChevronRight
                      size={16}
                      className="text-teal-400 transition group-hover:translate-x-1"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="mb-7 flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <Users size={20} />
                </div>
                <h3 className="text-xl font-bold">Our Services</h3>
              </div>
              <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-teal-300 to-emerald-500" />
            </div>

            <ul className="space-y-4">
              {[
                { name: "Search Shared Rides", icon: CarFront },
                { name: "Become a Captain", icon: UserRound },
                { name: "Ride Booking", icon: MapPin },
                { name: "Fare & Payments", icon: ArrowRight },
                { name: "Passenger Reviews", icon: MessageCircle },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <Icon size={16} className="shrink-0 text-teal-400" />
                    {item.name}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact and support */}
          <div>
            <div className="mb-7 flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <Headphones size={20} />
                </div>
                <h3 className="text-xl font-bold">Get in Touch</h3>
              </div>
              <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-teal-300 to-emerald-500" />
            </div>

            <ul className="space-y-5">
              <li className="flex items-center justify-center gap-3 sm:justify-start">
                <Mail size={18} className="shrink-0 text-teal-300" />
                <span className="break-all text-sm text-slate-300">
                  sanchari@gmail.com
                </span>
              </li>

              <li className="flex items-center justify-center gap-3 sm:justify-start">
                <MessageCircle size={18} className="shrink-0 text-teal-300" />
                <span className="text-sm text-slate-300">
                  9830966782
                </span>
              </li>

              <li className="flex items-center justify-center gap-3 sm:justify-start">
                <MapPin size={18} className="shrink-0 text-teal-300" />
                <span className="text-sm text-slate-300">
                  Kolkata, Sector V
                </span>
              </li>

              <li className="flex items-center justify-center gap-3 sm:justify-start">
                <Clock3 size={18} className="shrink-0 text-teal-300" />
                <span className="text-sm text-slate-300">
                  Support: 24 × 7
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal links */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-white/10 py-6 text-xs text-slate-400">
          <Link to="#" className="transition hover:text-teal-200">
            Terms & Conditions
          </Link>
          <Link to="#" className="transition hover:text-teal-200">
            Privacy Policy
          </Link>
          <Link to="#" className="transition hover:text-teal-200">
            Community Guidelines
          </Link>
          <Link to="#" className="transition hover:text-teal-200">
            Safety Guidelines
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-3 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 font-black text-[#062B2A]">
              S
            </div>
            <span className="font-bold text-white">Sanchari</span>
          </div>

          <p className="text-xs text-slate-400 sm:text-sm">
            Move together. Go farther.
          </p>

          <p className="text-xs text-slate-400 sm:text-sm">
            © 2026 Sanchari. All rights reserved.
          </p>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />
    </footer>
  );
};

export default Footer;
