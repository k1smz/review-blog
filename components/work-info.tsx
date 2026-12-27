import type { Review } from "@/lib/microcms";

type Props = {
  review: Review;
};

export function WorkInfo({ review }: Props) {
  const items = [
    { label: "作品名", value: review.workTitle },
    { label: "制作者・アーティスト", value: review.creator },
    { label: "作品情報", value: review.details },
  ].filter((item) => item.value);

  if (items.length === 0 && !review.workUrl) return null;

  return (
    <div className="mt-8 text-sm">
      <dl className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="sm:grid sm:grid-cols-[10rem_1fr]">
            <dt className="text-foreground/65">{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      {review.workUrl && (
        <a href={review.workUrl} target="_blank" rel="noopener" className="mt-4 inline-block font-bold underline underline-offset-4">
          作品ページを見る
        </a>
      )}
    </div>
  );
}
