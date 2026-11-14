import { MessageCircle, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import { Stars } from "./stars";

/** Mini recreation of a Vouch review detail / post screen */
export function ReviewDetailScreen() {
  return (
    <div className="flex h-full flex-col bg-[#121212] text-white">
      <div className="border-b border-[#333] px-3 py-2">
        <p className="text-[10px] text-[#B3B3B3]">Review</p>
        <h2 className="text-[13px] font-semibold">Ceramic mug that stays hot</h2>
      </div>

      <div className="flex-1 overflow-hidden px-3 py-3">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2A2A2A] text-[11px] font-semibold text-[#FF4757]">
            A
          </div>
          <div>
            <p className="text-[11px] font-medium">alex.writes</p>
            <p className="text-[9px] text-[#B3B3B3]">Verified purchase · 2d ago</p>
          </div>
        </div>

        <div className="mb-3 h-36 rounded-xl bg-gradient-to-tr from-[#252525] to-[#3A0050]/50" />

        <Stars rating={4} size={14} />
        <p className="mt-2 text-[11px] leading-relaxed text-[#E5E5E5]">
          Keeps coffee warm through a full standup. The handle stays cool — finally
          a desk mug that doesn&apos;t burn my fingers.
        </p>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#333] bg-[#1E1E1E] px-3 py-2.5">
          <button type="button" className="flex items-center gap-1.5 text-[10px] text-[#FF4757]">
            <ThumbsUp size={14} /> 64
          </button>
          <button type="button" className="flex items-center gap-1.5 text-[10px] text-[#5352ED]">
            <ThumbsDown size={14} /> 3
          </button>
          <button type="button" className="flex items-center gap-1.5 text-[10px] text-[#B3B3B3]">
            <MessageCircle size={14} /> 9
          </button>
          <button type="button" className="flex items-center gap-1.5 text-[10px] text-[#B3B3B3]">
            <Share2 size={14} />
          </button>
        </div>

        <div className="mt-3 space-y-2">
          <p className="text-[10px] font-medium text-white">Comments</p>
          <div className="rounded-lg bg-[#1E1E1E] px-2.5 py-2">
            <p className="text-[9px] text-[#B3B3B3]">
              <span className="font-medium text-white">sam · </span>
              Same experience. Worth the price.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
