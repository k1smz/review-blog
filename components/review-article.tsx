import type { Review } from "@/lib/microcms";
import { WorkInfo } from "@/components/work-info";

type Props = {
  review: Review;
};

export function ReviewArticle({ review }: Props) {
  return (
    <>
      <h1 className="mb-8 text-display font-bold">{review.title}</h1>
      <WorkInfo review={review} />
      <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: review.body }} />
    </>
  );
}
