import Link from "next/link";
import type { Review } from "@/lib/microcms";
import { ViewTransition } from "react";

type Props = {
  review: Review;
};

export function ReviewCard({ review }: Props) {
  return (
    <Link href={`/reviews/${review.id}`} className="block rounded-lg border border-foreground/10 p-4 hover:bg-foreground/5">
      <ViewTransition name={`review-title-${review.id}`} share="morph" default="none">
        <span className="mt-1 block font-semibold">{review.title}</span>
      </ViewTransition>
      {review.workTitle && <span className="mt-1 block text-sm text-foreground/60">{review.workTitle}</span>}
    </Link>
  );
}
