import type { Review } from "@/lib/microcms";
import { GenreCover } from "@/components/genre-cover";
import { TableOfContents } from "@/components/table-of-contents";
import { WorkInfo } from "@/components/work-info";
import { formatDate } from "@/lib/format";

type Props = {
  review: Review;
};

export function ReviewArticle({ review }: Props) {
  return (
    <div className="border border-foreground/15 bg-card">
      <GenreCover review={review} className="h-56 sm:h-80" iconClassName="size-32 sm:size-48" />
      <div className="mx-auto max-w-2xl px-5 py-8 sm:py-12">
        <h1 className="heading-ja text-display font-bold">{review.title}</h1>
        <p className="mt-3 text-sm text-foreground/65">
          {review.genre.name}、{formatDate(review.publishedAt ?? review.createdAt)}
        </p>
        <WorkInfo review={review} />
        <TableOfContents html={review.body} />
        <div className="prose prose-neutral mt-12 max-w-none leading-loose dark:prose-invert prose-h2:heading-ja prose-h2:mt-14 prose-h2:mb-4 prose-h2:scroll-mt-6 prose-h2:text-heading" dangerouslySetInnerHTML={{ __html: review.body }} />
      </div>
    </div>
  );
}
