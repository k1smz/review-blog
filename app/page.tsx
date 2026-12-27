import { getReviews } from "@/lib/reviews";
import { FeaturedReview } from "@/components/featured-review";
import { ReviewGrid } from "@/components/review-grid";
import { ViewTransition } from "react";

export default async function Home() {
  const reviews = await getReviews();
  const [latest, ...rest] = reviews.slice(0, 7);

  return (
    <ViewTransition>
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <h1 className="sr-only">最新のレビュー</h1>
        {latest && <FeaturedReview review={latest} />}
        <ReviewGrid reviews={rest} />
      </div>
    </ViewTransition>
  );
}
