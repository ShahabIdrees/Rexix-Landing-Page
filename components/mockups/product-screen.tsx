import { Stars } from "./stars";

/** Mini recreation of the Vouch product page (hero, stats, reviews) */
export function ProductScreen() {
  return (
    <div className="flex h-full flex-col bg-[#121212] text-white">
      <div className="h-32 bg-gradient-to-br from-[#2A2A2A] via-[#1E1E1E] to-[#FF4757]/25" />

      <div className="flex-1 px-3 py-3">
        <p className="text-[9px] tracking-wide text-[#FF4757] uppercase">
          Apex Audio
        </p>
        <h2 className="mt-0.5 text-[14px] leading-tight font-semibold">
          Studio One Headphones
        </h2>

        <div className="mt-2 flex items-center gap-2">
          <Stars rating={4.5} size={12} />
          <span className="text-[10px] text-[#B3B3B3]">4.5 · 312 reviews</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "Avg rating", value: "4.5" },
            { label: "Would buy", value: "87%" },
            { label: "Photos", value: "64" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[#333] bg-[#1E1E1E] px-1.5 py-2 text-center"
            >
              <p className="text-[12px] font-semibold text-white">{stat.value}</p>
              <p className="text-[8px] text-[#B3B3B3]">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[10px] font-medium">Recent reviews</p>
        <div className="mt-1.5 space-y-1.5">
          {[
            { t: "Bass is clean, not muddy", r: 5 },
            { t: "Clamp a bit tight at first", r: 4 },
          ].map((r) => (
            <div
              key={r.t}
              className="rounded-lg border border-[#333] bg-[#1E1E1E] px-2 py-1.5"
            >
              <Stars rating={r.r} size={9} />
              <p className="mt-0.5 text-[9px] text-[#E5E5E5]">{r.t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
