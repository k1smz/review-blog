import type { Metadata } from "next";
import Link from "next/link";
import { getGenres } from "@/lib/reviews";
import { JsonLd } from "@/components/json-ld";
import { AUTHOR_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "このブログについて",
  description: "運営者のプロフィールと、このブログについて",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const genres = await getGenres();

  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: { "@type": "Person", name: AUTHOR_NAME, url: SITE_URL },
        }}
      />
      <h1 className="mb-8 text-display font-bold">このブログについて</h1>
      <div className="prose dark:prose-invert">
        <h2>運営者</h2>
        <p>ジュヌセパ</p>

        <h2>扱っているジャンル</h2>
        <ul>
          {genres.map((genre) => (
            <li key={genre.id}>
              <Link href={`/genres/${genre.id}`}>{genre.name}</Link>
            </li>
          ))}
        </ul>

        <h2>このサイトの作り</h2>
        <p>
          Next.js と microCMS で作り、Vercel で公開しています。ソースコードは <a href="https://github.com/k1smz/review-blog">GitHub</a> で公開しています。
        </p>
      </div>
    </article>
  );
}
