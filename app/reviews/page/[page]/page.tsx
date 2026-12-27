import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getReviewsPage } from "@/lib/reviews";
import { ReviewArchive } from "@/components/review-archive";

// ページ全体がURLごとに変わるので、中身がそろってから切り替える
export const instant = false;

export async function generateStaticParams() {
  const { totalPages } = await getReviewsPage(1);
  const pages = Array.from({ length: totalPages - 1 }, (_, i) => ({ page: String(i + 2) }));
  return pages.length > 0 ? pages : [{ page: "2" }];
}

export async function generateMetadata({ params }: PageProps<"/reviews/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return { title: `記事一覧(${page}ページ目)` };
}

export default async function ReviewsPagedPage({ params }: PageProps<"/reviews/page/[page]">) {
  const { page } = await params;
  const pageNumber = Number(page);

  if (pageNumber === 1) permanentRedirect("/reviews");
  if (!Number.isInteger(pageNumber) || pageNumber < 1) notFound();

  const { reviews, totalPages } = await getReviewsPage(pageNumber);
  if (pageNumber > totalPages) notFound();

  return <ReviewArchive reviews={reviews} currentPage={pageNumber} totalPages={totalPages} />;
}
