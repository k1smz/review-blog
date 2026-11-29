import { cacheLife, cacheTag } from "next/cache";
import { client, type Review } from "./microcms";

export async function getReviews() {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews");

  const { contents } = await client.getList<Review>({
    endpoint: "reviews",
    queries: { limit: 20, orders: "-publishedAt" },
  });
  return contents;
}

// 記事1件を取得する。存在しなければ null を返す
export async function getReview(id: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews", `review-${id}`);

  try {
    return await client.getListDetail<Review>({ endpoint: "reviews", contentId: id });
  } catch {
    return null;
  }
}

// 全記事のIDだけを取得する(詳細ページをビルド時に作り置きするため)
export async function getAllReviewIds() {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews");

  const contents = await client.getAllContents<Review>({
    endpoint: "reviews",
    queries: { fields: "id" },
  });
  return contents.map((r) => r.id);
}