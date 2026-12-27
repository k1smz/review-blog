import type { Review } from "@/lib/microcms";
import { ReviewGrid } from "@/components/review-grid";
import { Pagination } from "@/components/pagination";
import { ViewTransition } from "react";

type Props = {
  reviews: Review[];
  currentPage: number;
  totalPages: number;
};

export function ReviewArchive({ reviews, currentPage, totalPages }: Props) {
  return (
    <ViewTransition>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="mb-6 text-2xl font-bold">記事一覧</h1>
        <ReviewGrid reviews={reviews} />
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </ViewTransition>
  );
}
