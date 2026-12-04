import { getReviews } from "@/lib/reviews";
import { ReviewCard } from "@/components/review-card";

export default async function Home() {
  const reviews = await getReviews();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">最新のレビュー</h1>
      <ul className="space-y-4">
        {reviews.slice(0, 5).map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </div>
  );
}
