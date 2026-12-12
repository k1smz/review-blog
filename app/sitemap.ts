import type { MetadataRoute } from "next";
import { getAllReviewsForSitemap, getGenres, getReviewsPage } from "@/lib/reviews";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [reviews, genres, { totalPages }] = await Promise.all([
    getAllReviewsForSitemap(),
    getGenres(),
    getReviewsPage(1),
  ]);

const staticPages = [
  { url: SITE_URL },
  { url: `${SITE_URL}/reviews` },
  { url: `${SITE_URL}/about` },
];

  const archivePages = Array.from({ length: totalPages - 1 }, (_, i) => ({
    url: `${SITE_URL}/reviews/page/${i + 2}`,
  }));

  const genrePages = genres.map((genre) => ({
    url: `${SITE_URL}/genres/${genre.id}`,
  }));

  const reviewPages = reviews.map((review) => ({
    url: `${SITE_URL}/reviews/${review.id}`,
    lastModified: review.revisedAt,
  }));

  return [...staticPages, ...archivePages, ...genrePages, ...reviewPages];
}