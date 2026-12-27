import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client, type Review } from "@/lib/microcms";
import { ReviewArticle } from "@/components/review-article";

// ページ全体がURLごとに変わるので、中身がそろってから切り替える
export const instant = false;

export const metadata: Metadata = {
  title: "プレビュー",
  robots: { index: false },
};

export default function PreviewPage(props: PageProps<"/preview/[id]">) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-2xl px-4 py-10">読み込み中…</p>}>
      <Draft {...props} />
    </Suspense>
  );
}

// "use cache" を付けない = 開くたびにmicroCMSへ取りに行く
async function Draft({ params, searchParams }: PageProps<"/preview/[id]">) {
  const { id } = await params;
  const { draftKey } = await searchParams;
  if (typeof draftKey !== "string") notFound();

  const review = await client.getListDetail<Review>({ endpoint: "reviews", contentId: id, queries: { draftKey } }).catch(() => null);
  if (!review) notFound();

  return (
    <article className="mx-auto max-w-5xl px-4 py-8">
      <p className="mb-6 rounded-lg border border-foreground/10 bg-foreground/5 px-4 py-2 text-sm">下書きのプレビューを表示しています。このページは公開されていません。</p>
      <ReviewArticle review={review} />
    </article>
  );
}
