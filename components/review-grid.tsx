import type { Review } from "@/lib/microcms";
import { ReviewCard } from "@/components/review-card";

type Props = {
  reviews: Review[];
};

export function ReviewGrid({ reviews }: Props) {
  return (
    <ul className="grid gap-6 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}
