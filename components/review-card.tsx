import Link from "next/link";
import type { Review } from "@/lib/microcms";
import { GenreCover } from "@/components/genre-cover";
import { formatDate } from "@/lib/format";

type Props = {
  review: Review;
};

export function ReviewCard({ review }: Props) {
  return (
    <Link href={`/reviews/${review.id}`} className="group flex h-full flex-col border border-foreground/15 bg-card">
      <GenreCover review={review} className="aspect-5/2" iconClassName="size-16" />
      <span className="flex flex-1 flex-col p-5">
        <span className="heading-ja block text-lg leading-normal font-bold group-hover:underline">{review.title}</span>
        <span className="mt-auto pt-4 text-sm text-foreground/65">
          {review.genre.name}、{formatDate(review.publishedAt ?? review.createdAt)}
        </span>
      </span>
    </Link>
  );
}
