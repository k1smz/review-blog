import type { Metadata } from "next";
import { getReviewsPage } from "@/lib/reviews";
import { ReviewArchive } from "@/components/review-archive";

export const metadata: Metadata = { title: "記事一覧" };

export default async function ReviewsPage() {
  const { reviews, totalPages } = await getReviewsPage(1);
  return <ReviewArchive reviews={reviews} currentPage={1} totalPages={totalPages} />;
}
