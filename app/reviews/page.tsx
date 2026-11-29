import Link from "next/link";
import { getReviews } from "@/lib/reviews";

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <ul>
      {reviews.map((review) => (
        <li key={review.id}>
          <Link href={`/reviews/${review.id}`}>{review.title}</Link>
        </li>
      ))}
    </ul>
  );
}
