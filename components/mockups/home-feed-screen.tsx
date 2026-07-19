import Image from "next/image";
import { Mail, MessageCircle, ThumbsDown, ThumbsUp, UserCircle2 } from "lucide-react";
import { Stars } from "./stars";

const FEED = [
  {
    user: "maya.k",
    product: "AirPulse Pro buds",
    brand: "SonicLab",
    rating: 5,
    title: "Battery lasts through long flights",
    snippet: "Used these on a 14-hour haul. Still had charge left when I landed.",
    likes: 128,
    comments: 14,
  },
  {
    user: "jordan_r",
    product: "Nova Knit runners",
    brand: "Stride Co",
    rating: 2,
    title: "Heel lining shredded in weeks",
    snippet: "Looked great day one. After three weeks of normal use, lining was gone.",
    likes: 86,
    comments: 31,
  },
];

/** Mini recreation of the Rexix home feed (logo header + review cards) */
export function HomeFeedScreen() {
  return (
    <div className="flex h-full flex-col bg-[#121212] text-white">
      <div className="flex items-center justify-between border-b border-[#333] px-3 py-2">
        <Image
          src="/rexix-wordmark-dark.png"
          alt="Rexix"
          width={78}
          height={22}
          className="object-contain"
        />
        <div className="flex items-center gap-2">
          <Mail size={16} className="text-[#FF4757]" />
          <UserCircle2 size={16} className="text-[#FF4757]" />
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-hidden px-2.5 py-2">
        {FEED.map((post) => (
          <article
            key={post.title}
            className="rounded-xl border border-[#333] bg-[#1E1E1E] p-2.5"
          >
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2A2A2A] text-[10px] font-semibold text-[#FF4757]">
                {post.user.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium">{post.user}</p>
                <p className="truncate text-[9px] text-[#B3B3B3]">
                  {post.product} · {post.brand}
                </p>
              </div>
            </div>

            <div className="mb-1.5 h-20 overflow-hidden rounded-lg bg-gradient-to-br from-[#2A2A2A] via-[#1a1520] to-[#FF4757]/30">
              <div className="flex h-full items-end p-2">
                <span className="rounded bg-black/40 px-1.5 py-0.5 text-[8px] text-white/80">
                  Review photo
                </span>
              </div>
            </div>

            <Stars rating={post.rating} size={10} />
            <h3 className="mt-1 text-[11px] leading-snug font-semibold">
              {post.title}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-[9px] leading-relaxed text-[#B3B3B3]">
              {post.snippet}
            </p>

            <div className="mt-2 flex items-center gap-3 text-[#B3B3B3]">
              <span className="flex items-center gap-1 text-[9px]">
                <ThumbsUp size={11} className="text-[#FF4757]" /> {post.likes}
              </span>
              <span className="flex items-center gap-1 text-[9px]">
                <ThumbsDown size={11} className="text-[#5352ED]" /> 4
              </span>
              <span className="flex items-center gap-1 text-[9px]">
                <MessageCircle size={11} /> {post.comments}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
