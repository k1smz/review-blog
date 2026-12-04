import type { Review } from "./microcms";
import { AUTHOR_NAME, SITE_URL } from "./site";

// ジャンルのコンテンツIDごとに、schema.orgの作品の型と「制作者」を表す項目を決める
const WORK_TYPES: Record<string, { type: string; creatorKey: string; creatorType: string }> = {
  game: { type: "VideoGame", creatorKey: "author", creatorType: "Organization" },
  movie: { type: "Movie", creatorKey: "director", creatorType: "Person" },
  music: { type: "MusicAlbum", creatorKey: "byArtist", creatorType: "MusicGroup" },
};

export function buildReviewJsonLd(review: Review) {
  const url = `${SITE_URL}/reviews/${review.id}`;
  const work = WORK_TYPES[review.genre.id];

  const about =
    work && review.workTitle
      ? {
          "@type": work.type,
          name: review.workTitle,
          ...(review.creator && {
            [work.creatorKey]: { "@type": work.creatorType, name: review.creator },
          }),
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: review.title,
    url,
    mainEntityOfPage: url,
    datePublished: review.publishedAt,
    dateModified: review.revisedAt,
    image: review.thumbnail ? [`${review.thumbnail.url}?w=1200&h=630&fit=crop`] : undefined,
    author: { "@type": "Person", name: AUTHOR_NAME, url: SITE_URL },
    about,
  };
}