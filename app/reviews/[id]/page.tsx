import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllReviewIds, getReview } from "@/lib/reviews";
import { WorkInfo } from "@/components/work-info";
import { SITE_NAME } from "@/lib/site";
import { buildReviewJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";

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

  const description = `${review.genre.name}「${review.workTitle ?? review.title}」のレビュー`;
  const url = `/reviews/${review.id}`;

  return {
    title: review.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "ja_JP",
      title: review.title,
      description,
      url,
      publishedTime: review.publishedAt,
      modifiedTime: review.revisedAt,
      images: review.thumbnail ? [{ url: `${review.thumbnail.url}?w=1200&h=630&fit=crop`, width: 1200, height: 630 }] : undefined,
    },
  };
}

export default async function ReviewPage({ params }: PageProps<"/reviews/[id]">) {
  const { id } = await params;
  if (id === PLACEHOLDER) notFound();

  const review = await getReview(id);
  if (!review) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <JsonLd data={buildReviewJsonLd(review)} />
      <h1 className="mb-8 text-display font-bold">{review.title}</h1>
      <WorkInfo review={review} />
      <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: review.body }} />
    </article>
  );
}
