import type { Review } from "@/lib/microcms";
import { ReviewCard } from "@/components/review-card";
import { Pagination } from "@/components/pagination";

type Props = {
  reviews: Review[];
  currentPage: number;
  totalPages: number;
};

export function ReviewArchive({ reviews, currentPage, totalPages }: Props) {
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
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
