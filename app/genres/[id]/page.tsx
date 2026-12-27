import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGenre, getGenres, getReviewsByGenre } from "@/lib/reviews";
import { ReviewGrid } from "@/components/review-grid";
import { ViewTransition } from "react";

export async function generateStaticParams() {
  const genres = await getGenres();
  return genres.map((genre) => ({ id: genre.id }));
}

export async function generateMetadata({ params }: PageProps<"/genres/[id]">): Promise<Metadata> {
  const { id } = await params;
  const genre = await getGenre(id);
  if (!genre) return {};
  return { title: `${genre.name}のレビュー` };
}

// ページ全体がURLごとに変わるので、中身がそろってから切り替える
export const instant = false;

export default async function GenrePage({ params }: PageProps<"/genres/[id]">) {
  const { id } = await params;
  const genre = await getGenre(id);
  if (!genre) notFound();

  const reviews = await getReviewsByGenre(id);

  return (
    <ViewTransition>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="mb-6 text-2xl font-bold">{genre.name}のレビュー</h1>
        {reviews.length > 0 ? <ReviewGrid reviews={reviews} /> : <p className="text-foreground/60">まだ記事がありません。</p>}
      </div>
    </ViewTransition>
  );
}
