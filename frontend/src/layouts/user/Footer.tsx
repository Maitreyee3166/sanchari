import {
  ChevronRight,
  Cross,
  LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <>
      <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-emerald-950 via-40% to-teal-700 px-1 py-1 text-center backdrop-blur-sm sm:px-6 md:px-10 lg:text-left">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-emerald-600/10 blur-3xl sm:h-80 sm:w-80" />

          <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-emerald-700/10 blur-3xl sm:h-96 sm:w-96" />

          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-emerald-600/10 blur-3xl sm:h-72 sm:w-72" />

          <div className="absolute bottom-10 right-4 h-28 w-28 rounded-full border border-emerald-500/5 sm:right-10 sm:h-40 sm:w-40" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-0 py-2 sm:px-2 sm:py-10 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <div className="w-full">
              {/* Logo */}
              <div className="flex items-center gap-2 mb-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-900 font-black text-white font-extrabold text-4xl">
                  S
                </div>

                <span className="font-bold text-white text-2xl">Sanchari</span>
              </div>

              {/* Social Icons */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                {/* Facebook */}
                <Link
                  to="#"
                  
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-teal-400/50 bg-gradient-to-br from-teal-500/20 to-teal-600/20 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-300 hover:bg-teal-500/30 hover:text-teal-200 hover:shadow-lg hover:shadow-orange-900/30 sm:h-12 sm:w-12"
                >
                  <FaFacebook size={20} className="text-teal-400" />
                </Link>

                {/* Instagram */}
                <Link
                  to="#"
                 
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-teal-400/50 bg-gradient-to-br from-teal-500/20 to-teal-600/20 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-300 hover:bg-teal-500/30 hover:text-teal-200 hover:shadow-lg hover:shadow-orange-900/30 sm:h-12 sm:w-12"
                >
                  <BsInstagram size={20} className="text-teal-400" />
                </Link>

                {/* YouTube */}
                <Link
                  to="#"
                  
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-teal-400/50 bg-gradient-to-br from-teal-500/20 to-teal-600/20 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-300 hover:bg-teal-500/30 hover:text-teal-200 hover:shadow-lg hover:shadow-orange-900/30 sm:h-12 sm:w-12"
                >
                  <BsYoutube size={21} className="text-teal-400" />
                </Link>
              </div>
            </div>
            <div className="w-full">
              {/* Title */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-200 sm:h-11 sm:w-11">
                    <UserRound strokeWidth={1.8} />
                  </div>

                  <h5 className="font-display text-xl font-semibold text-[#fff5df] sm:text-2xl">
                    Contact Us
                  </h5>
                </div>

                {/* Underline */}
                <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-400 to-yellow-300 sm:mt-4 sm:w-14 lg:mx-0" />
              </div>

              {/* Contact Details */}
              <ul className="space-y-5 sm:space-y-6">
                {/* Email */}
                <li className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-200 sm:h-11 sm:w-11">
                    <Mail size={20} />
                  </div>

                  <p className="break-all text-sm text-white/90 sm:text-base">
                    sanchari@gmail.com
                  </p>
                </li>

                {/* WhatsApp */}
                <li className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-200 sm:h-11 sm:w-11">
                    <MessageCircle size={20} />
                  </div>

                  <p className="text-sm text-white/90 sm:text-base">
                    9830966782
                  </p>
                </li>

                {/* Location */}
                <li className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-200 sm:h-11 sm:w-11">
                    <MapPin size={20} />
                  </div>

                  <p className="text-sm text-white/90 sm:text-base">
                    Kolkata Sector V
                  </p>
                </li>
              </ul>
            </div>

            <div className="w-full">
              
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-400 sm:h-11 sm:w-11">
                    <LinkIcon size={22} strokeWidth={1.8} />
                  </div>

                  <h5 className="font-display text-xl font-semibold text-[#fff5df] sm:text-2xl">
                    Quick Links
                  </h5>
                </div>

                {/* Underline */}
                <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-400 to-yellow-300 sm:mt-4 sm:w-14 lg:mx-0" />
              </div>

              {/* Links */}
              <ul className="space-y-4 sm:space-y-5">
                {/* Terms */}
                <li>
                  <Link
                    to="#"
                    className="group flex items-start justify-center gap-2 text-sm text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-orange-300 sm:gap-3 sm:text-base lg:justify-start"
                  >
                    <ChevronRight
                      size={18}
                      className="mt-0.5 shrink-0 text-teal-400 transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span>Terms &amp; Conditions</span>
                  </Link>
                </li>

                {/* Community Guidelines */}
                <li>
                  <Link
                    to="#"
                    className="group flex items-start justify-center gap-2 text-sm text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-orange-300 sm:gap-3 sm:text-base lg:justify-start"
                  >
                    <ChevronRight
                      size={18}
                      className="mt-0.5 shrink-0 text-teal-400 transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span className="leading-6">Community Guidelines</span>
                  </Link>
                </li>

                {/* Privacy */}
                <li>
                  <Link
                    to="#"
                    className="group flex items-start justify-center gap-2 text-sm text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-orange-300 sm:gap-3 sm:text-base lg:justify-start"
                  >
                    <ChevronRight
                      size={18}
                      className="mt-0.5 shrink-0 text-teal-400 transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span>Privacy Policy</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="group flex items-start justify-center gap-2 text-sm text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-orange-300 sm:gap-3 sm:text-base lg:justify-start"
                  >
                    <ChevronRight
                      size={18}
                      className="mt-0.5 shrink-0 text-teal-400 transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span className="flex text-xl gap-1">24 <X className="pt-1"/> 7</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="my-2 flex items-center sm:my-8 sm:gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/60 to-teal-500/20" />

            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-teal-500/60 to-teal-500/20" />
          </div>

          <div className="text-center">
            <div className="flex justify-center items-center gap-2 text-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-900 border border-teal-700 font-black text-white">
                S
              </div>

              <span className="font-bold text-white">Sanchari</span>
            </div>

            <p className="mt-2 text-xs text-white sm:text-sm">
              Move together. Go farther.
            </p>

            <p className="mt-2 break-all font-ui text-[11px] text-white sm:mt-3 sm:text-xs">
              © 2026 Sanchari
            </p>
          </div>
        </div>

       
        <div className="h-px w-full mb-3 mt-0 bg-gradient-to-r from-transparent via-teal-500 to-transparent" />
      </footer>
    </>
  );
};

export default Footer;
