import { Star } from "lucide-react";
import type { ReviewItem } from "@/lib/types";

interface ReviewCardProps {
  review: ReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < review.rating
                    ? "fill-[#B8923A] text-[#B8923A]"
                    : "text-[#DCE3EC]"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          {review.isSample && (
            <span className="rounded bg-[#E8EEF5] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#1F3A5F]">
              Sample Data
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#4A5560]">&ldquo;{review.text}&rdquo;</p>
      </div>
      <div className="mt-4 border-t border-[#F3F5F7] pt-3 text-xs text-[#4A5560]">
        <span className="font-semibold text-[#1F3A5F]">
          {review.firstName} {review.lastInitial}.
        </span>{" "}
        · {review.date} · {review.source}
      </div>
    </article>
  );
}
