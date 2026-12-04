import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-foreground/10">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          レビューブログ
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/reviews" className="text-sm hover:underline">
            記事一覧
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
