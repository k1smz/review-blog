import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGenre, getGenres, getReviewsByGenre } from "@/lib/reviews";
import { ReviewCard } from "@/components/review-card";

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

export default async function GenrePage({ params }: PageProps<"/genres/[id]">) {
  const { id } = await params;
  const genre = await getGenre(id);
  if (!genre) notFound();

  const reviews = await getReviewsByGenre(id);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">{genre.name}のレビュー</h1>
      {reviews.length > 0 ? (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-foreground/60">まだ記事がありません。</p>
      )}
    </div>
  );
}
