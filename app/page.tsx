import Link from "next/link";
import { getReviews } from "@/lib/reviews";

export default async function Home() {
  const reviews = await getReviews();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">最新のレビュー</h1>
      <ul className="space-y-4">
        {reviews.slice(0, 5).map((review) => (
          <li key={review.id}>
            <Link href={`/reviews/${review.id}`} className="block rounded-lg border border-foreground/10 p-4 hover:bg-foreground/5">
              <span className="text-xs text-foreground/60">{review.genre.name}</span>
              <span className="mt-1 block font-semibold">{review.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
