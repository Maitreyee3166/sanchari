
import { useState } from "react";
import {
  Headphones,
  MessageCircle,
  Phone,
  Mail,
  ShieldCheck,
  CarFront,
  Wallet,
  UserRound,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertTriangle,
  Send,
  CircleHelp,
} from "lucide-react";

const faqs = [
  {
    category: "Account & Profile",
    question: "How can I update my driver profile?",
    answer:
      "Open your driver profile and select Edit Profile. You can update your personal details and profile information. Some verified details may require admin approval.",
  },
  {
    category: "Rides & Bookings",
    question: "How do I accept a ride request?",
    answer:
      "Go to your Ride Requests section, review the passenger's pickup and drop locations, and select Accept. Once accepted, the booking details will be available in your active rides.",
  },
  {
    category: "Rides & Bookings",
    question: "What should I do if a passenger cancels?",
    answer:
      "You will receive a notification when a passenger cancels. The cancelled booking will be reflected in your ride history.",
  },
  {
    category: "Payments",
    question: "When will I receive my ride payment?",
    answer:
      "Payment status and transaction details are available in your payment history. If a completed ride payment is missing, contact support with your booking ID.",
  },
  {
    category: "Payments",
    question: "How do driver tips work?",
    answer:
      "Passengers can optionally send you a tip after completing their ride. Tips are separate from the ride fare and can be viewed in your payment details.",
  },
  {
    category: "Account & Profile",
    question: "Why is my driver account not verified?",
    answer:
      "Your account may still be under review or additional documents may be required. Check your verification status or contact support for assistance.",
  },
  {
    category: "Safety",
    question: "What should I do if I face a safety issue?",
    answer:
      "Prioritize your safety. Move to a safe location if possible and contact local emergency services when necessary. You can also report the incident to Sanchari support.",
  },
];

const categories = [
  {
    title: "Account & Profile",
    description: "Profile, verification and account settings",
    icon: UserRound,
  },
  {
    title: "Rides & Bookings",
    description: "Ride requests, cancellations and trip issues",
    icon: CarFront,
  },
  {
    title: "Payments & Earnings",
    description: "Fare, payments, tips and transactions",
    icon: Wallet,
  },
  {
    title: "Safety & Security",
    description: "Safety concerns and reporting issues",
    icon: ShieldCheck,
  },
];

const HelpSupport = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formData, setFormData] = useState({
    subject: "",
    bookingId: "",
    message: "",
  });

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Support request:", formData);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10 mt-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Quick Support Categories */}
        <section>
        
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.title}
                  type="button"
                  onClick={() =>
                    setActiveCategory(
                      category.title === "Payments & Earnings"
                        ? "Payments"
                        : category.title === "Safety & Security"
                          ? "Safety"
                          : category.title
                    )
                  }
                  className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-semibold text-slate-800">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                  Frequently asked questions
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Quick answers to common driver questions.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearch("");
                }}
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Clear filters
              </button>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {["All", "Account & Profile", "Rides & Bookings", "Payments", "Safety"].map(
                (category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      activeCategory === category
                        ? "bg-emerald-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                    }`}
                  >
                    {category}
                  </button>
                )
              )}
            </div>

            <div className="space-y-3">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div>
                        <span className="mb-2 block text-xs font-semibold text-emerald-600">
                          {faq.category}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {faq.question}
                        </span>
                      </div>

                      {openFaq === index ? (
                        <ChevronUp className="shrink-0 text-emerald-600" />
                      ) : (
                        <ChevronDown className="shrink-0 text-slate-400" />
                      )}
                    </button>

                    {openFaq === index && (
                      <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
                  <CircleHelp
                    size={34}
                    className="mx-auto text-slate-300"
                  />
                  <h3 className="mt-3 font-semibold text-slate-700">
                    No matching questions found
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Try another search term or category.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Cards */}
          <aside className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Still need help?
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Our support team is here to assist you.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <MessageCircle size={23} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                Submit a support request
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Tell us about your issue and our team can help you resolve it.
              </p>
              <a
                href="#support-form"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Contact support <Send size={15} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Mail size={23} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                Email support
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Send us your questions or report an issue through email.
              </p>
              <p className="mt-4 text-xs text-slate-400">
                Configure your official support email here.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Clock size={23} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                Support availability
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Submit a request anytime. Our team will respond according to
                its support hours.
              </p>
            </div>
          </aside>
        </section>

        {/* Emergency Assistance */}
        <section className="overflow-hidden rounded-2xl border border-red-100 bg-red-50 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <AlertTriangle size={25} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-red-800">
                  Need emergency assistance?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-red-700">
                  If you or someone else is in immediate danger, contact local
                  emergency services first. Sanchari support is not a
                  replacement for emergency services.
                </p>
              </div>
            </div>

            <a
              href="tel:112"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <Phone size={17} />
              Emergency: 112
            </a>
          </div>
        </section>

        {/* Support Form */}
        <section
          id="support-form"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-7">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <Headphones size={17} />
              DRIVER ASSISTANCE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Describe your issue and provide the relevant booking ID if
              applicable.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Issue subject
              </label>
              <select
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select an issue</option>
                <option value="Account and verification">
                  Account and verification
                </option>
                <option value="Ride and booking issue">
                  Ride and booking issue
                </option>
                <option value="Payment and earnings">
                  Payment and earnings
                </option>
                <option value="Passenger related issue">
                  Passenger related issue
                </option>
                <option value="Safety concern">Safety concern</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Booking ID <span className="font-normal text-slate-400">(Optional)</span>
              </label>
              <input
                type="text"
                value={formData.bookingId}
                onChange={(e) =>
                  setFormData({ ...formData, bookingId: e.target.value })
                }
                placeholder="Enter your booking ID"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Describe your issue
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Explain your issue in detail..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:w-auto"
            >
              <Send size={17} />
              Submit request
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-6 text-center">
          <p className="text-sm text-slate-500">
            Need more assistance? We're always working to improve your
            experience with{" "}
            <span className="font-semibold text-emerald-700">Sanchari.</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HelpSupport;
