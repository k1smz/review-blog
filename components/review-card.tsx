import Link from "next/link";
import type { Review } from "@/lib/microcms";

type Props = {
  review: Review;
};

export function ReviewCard({ review }: Props) {
  return (
    <Link href={`/reviews/${review.id}`} className="block rounded-lg border border-foreground/10 p-4 hover:bg-foreground/5">
      <span className="text-xs text-foreground/60">{review.genre.name}</span>
      <span className="mt-1 block font-semibold">{review.title}</span>
      {review.workTitle && <span className="mt-1 block text-sm text-foreground/60">{review.workTitle}</span>}
    </Link>
  );
}
