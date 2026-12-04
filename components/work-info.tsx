import type { Review } from "@/lib/microcms";

type Props = {
  review: Review;
};

export function WorkInfo({ review }: Props) {
  const items = [
    { label: "ジャンル", value: review.genre.name },
    { label: "作品名", value: review.workTitle },
    { label: "制作者・アーティスト", value: review.creator },
    { label: "作品情報", value: review.details },
  ].filter((item) => item.value);

  return (
    <dl className="mb-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-lg border border-foreground/10 p-4 text-sm">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-foreground/60">{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
