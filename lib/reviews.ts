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