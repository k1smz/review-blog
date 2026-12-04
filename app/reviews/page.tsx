import { getReviews } from "@/lib/reviews";
import { ReviewCard } from "@/components/review-card";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "記事一覧" };

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">記事一覧</h1>
      <ul className="space-y-4">
        {reviews.map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </div>
  );
}
