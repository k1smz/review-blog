import Link from "next/link";
import type { Review } from "@/lib/microcms";
import { ViewTransition } from "react";
import { GenreCover } from "@/components/genre-cover";
import { formatDate, toPlainText } from "@/lib/format";

type Props = {
  review: Review;
};

export function FeaturedReview({ review }: Props) {
  return (
    <Link href={`/reviews/${review.id}`} className="group grid border border-foreground/15 bg-card sm:grid-cols-[2fr_3fr]">
      <GenreCover genreId={review.genre.id} icon={review.icon?.[0]} className="h-56 sm:h-full sm:min-h-96" iconClassName="size-32 sm:size-48" />
      <span className="flex flex-col justify-center p-6 sm:p-10">
        <ViewTransition name={`review-title-${review.id}`} share="morph" default="none">
          <span className="heading-ja block text-display font-bold group-hover:underline">{review.title}</span>
        </ViewTransition>
        <span className="mt-3 block text-sm text-foreground/65">
          {review.genre.name}、{formatDate(review.publishedAt ?? review.createdAt)}
        </span>
        <span className="mt-6 line-clamp-4 max-w-prose leading-loose">{toPlainText(review.body)}</span>
      </span>
    </Link>
  );
}
