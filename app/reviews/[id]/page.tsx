import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllReviewIds, getReview } from "@/lib/reviews";

const PLACEHOLDER = "__placeholder__";

// ビルド時に、全記事分のページを作り置きする
export async function generateStaticParams() {
  const ids = await getAllReviewIds();
  if (ids.length === 0) return [{ id: PLACEHOLDER }];
  return ids.map((id) => ({ id }));
}

// <title> や説明文(SEO用の情報)を記事ごとに作る
export async function generateMetadata({ params }: PageProps<"/reviews/[id]">): Promise<Metadata> {
  const { id } = await params;
  const review = await getReview(id);
  if (!review) return {};
  return {
    title: review.title,
    description: `${review.genre.name}「${review.workTitle ?? review.title}」のレビュー`,
  };
}

export default async function ReviewPage({ params }: PageProps<"/reviews/[id]">) {
  const { id } = await params;
  if (id === PLACEHOLDER) notFound();

  const review = await getReview(id);
  if (!review) notFound();

  return (
    <article>
      <h1>{review.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: review.body }} />
    </article>
  );
}
