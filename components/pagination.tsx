import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
};

function pageHref(page: number) {
  return page === 1 ? "/reviews" : `/reviews/page/${page}`;
}

export function Pagination({ currentPage, totalPages }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="ページ送り" className="mt-10 flex items-center justify-between text-sm">
      {currentPage > 1 ? (
        <Link href={pageHref(currentPage - 1)} className="hover:underline">
          ← 前のページ
        </Link>
      ) : (
        <span />
      )}
      <span className="text-foreground/60">
        {currentPage} / {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link href={pageHref(currentPage + 1)} className="hover:underline">
          次のページ →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
