import Link from "next/link";
import type { Review } from "@/lib/microcms";
import { GenreCover } from "@/components/genre-cover";
import { formatDate, toPlainText } from "@/lib/format";

type Props = {
  review: Review;
};

export function FeaturedReview({ review }: Props) {
  return (
    <Link href={`/reviews/${review.id}`} className="group block border border-foreground/15 bg-card">
      <GenreCover review={review} className="aspect-5/2" iconClassName="size-16 sm:size-48" />
      <span className="mx-auto block max-w-2xl px-5 py-8 sm:py-12">
        <span className="heading-ja block text-display font-bold group-hover:underline">{review.title}</span>
        <span className="mt-3 block text-sm text-foreground/65">
          {review.genre.name}、{formatDate(review.publishedAt ?? review.createdAt)}
        </span>
        <span className="mt-6 line-clamp-3 leading-loose">{toPlainText(review.body)}</span>
      </span>
    </Link>
  );
}
