import Link from "next/link";
import { getGenres } from "@/lib/reviews";
import { ThemeToggle } from "@/components/theme-toggle";

export async function SiteHeader() {
  const genres = await getGenres();

  return (
    <header>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-5">
        <Link href="/" className="text-lg font-bold">
          レビューブログ
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          {genres.map((genre) => (
            <Link key={genre.id} href={`/genres/${genre.id}`} className="hover:underline">
              {genre.name}
            </Link>
          ))}
          <Link href="/reviews" className="hover:underline">
            記事一覧
          </Link>
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
