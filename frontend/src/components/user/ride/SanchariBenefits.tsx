
import {
  Gift,
  Coins,
  Users,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const offers = [
  {
    id: 1,
    tag: "SHARED RIDE BENEFIT",
    title: "Share More,",
    highlight: "Save More!",
    description:
      "Get an extra 5% fare discount when another passenger joins an eligible shared ride.",
    offer: "EXTRA 5% OFF",
    action: "SHARED RIDE SAVINGS",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
    color: "from-[#061B2D]/95 via-[#064E46]/65 to-transparent",
  },
  {
    id: 2,
    tag: "SANCHARI REWARDS",
    title: "Pay & Earn",
    highlight: "Reward Coins!",
    description:
      "Earn 5 reward coins for every ₹100 spent on eligible payments.",
    offer: "5 COINS / ₹100",
    action: "EARN REWARDS",
    icon: Coins,
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=85",
    color: "from-[#061B2D]/95 via-[#064E46]/65 to-transparent",
  },
  {
    id: 3,
    tag: "COIN REDEMPTION",
    title: "Your Coins,",
    highlight: "Your Savings!",
    description:
      "Use your collected reward coins to get discounts on eligible rides.",
    offer: "30 COINS = ₹10 OFF",
    action: "REDEEM REWARDS",
    icon: Gift,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
    color: "from-[#061B2D]/95 via-[#064E46]/65 to-transparent",
  },
];

const SanchariBenefits = () => {
  return (
    <section className="overflow-hidden bg-[#F5F8F7] py-12 sm:py-14">

      {/* Heading */}
      <div className="mx-auto mb-8 max-w-7xl px-5 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ea8109]/20 bg-white px-4 py-2 text-[10px] font-extrabold tracking-[2px] text-[#ea8109] shadow-sm">
          <Sparkles size={14} />
          SANCHARI OFFERS
        </span>

      </div>

      {/* Offer Slider */}
      <div className="group relative overflow-hidden">
        <div className="flex w-max animate-offer-scroll group-hover:[animation-play-state:paused]">

          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 gap-10 pr-10"
            >
              {offers.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={`${group}-${item.id}`}
                    className="w-[290px] shrink-0 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_8px_25px_rgba(6,27,45,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[335px]"
                  >

                    {/* Image Banner */}
                    <div className="relative h-[145px] overflow-hidden bg-gradient-to-br from-[#061B2D] via-[#064E46] to-[#0D9488]">

                      <img
                        src={item.image}
                        alt={item.tag}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                      />

                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color}`}
                      />

                      {/* Tag */}
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[9px] font-extrabold tracking-widest text-white backdrop-blur-md">
                          {item.tag}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-white backdrop-blur-md">
                        <Icon size={21} />
                      </div>

                      {/* Title */}
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-[23px] font-black leading-tight tracking-tight text-white">
                          {item.title}
                          <span className="block text-yellow-300">
                            {item.highlight}
                          </span>
                        </h3>
                      </div>

                      {/* Decorative Circle */}
                      <div className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full border-[18px] border-white/10" />
                    </div>

                    {/* Offer Details */}
                    <div className="p-4">

                      {/* <p className="min-h-[36px] text-[12px] leading-[18px] text-slate-500">
                        {item.description}
                      </p> */}

                      {/* Offer Badge */}
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#FFF5CE] px-3 py-2 text-[11px] font-black tracking-wide text-[#795B00]">
                          {item.offer}
                        </span>

                        <span className="flex items-center gap-1 text-[9px] font-bold text-[#087F72]">
                          <CheckCircle2 size={12} />
                          ELIGIBLE RIDES
                        </span>
                      </div>

                      {/* Benefit Footer */}
                      <div className="mt-3 flex items-center justify-between rounded-xl border border-dashed border-[#0D9488]/40 bg-[#F1F9F7] p-2.5">
                        <div>
                          <p className="text-[9px] font-bold tracking-widest text-slate-400">
                            YOUR BENEFIT
                          </p>

                          <p className="mt-0.5 text-[11px] font-extrabold tracking-wide text-[#064E46]">
                            {item.action}
                          </p>
                        </div>

                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#064E46] text-white">
                          <ArrowUpRight size={17} />
                        </div>
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>
          ))}

        </div>
      </div>

      {/* Bottom Note */}
      <p className="mt-6 text-center text-[10px] text-slate-400">
        *Offers and rewards are subject to applicable ride and payment eligibility.
      </p>

      <style>{`
        @keyframes offerScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-offer-scroll {
          width: max-content;
          animation: offerScroll 38s linear infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-offer-scroll {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default SanchariBenefits;
