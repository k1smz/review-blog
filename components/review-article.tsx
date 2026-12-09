import type { Review } from "@/lib/microcms";
import { WorkInfo } from "@/components/work-info";
import { ViewTransition } from "react";

type Props = {
  review: Review;
};

export function ReviewArticle({ review }: Props) {
  return (
    <>
      <ViewTransition name={`review-title-${review.id}`} share="morph" default="none">
        <h1 className="mb-8 text-display font-bold">{review.title}</h1>
      </ViewTransition>
      <WorkInfo review={review} />
      <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: review.body }} />
    </>
  );
}
