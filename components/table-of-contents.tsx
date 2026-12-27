import { getHeadings } from "@/lib/toc";

export function TableOfContents({ html }: { html: string }) {
  const headings = getHeadings(html);
  if (headings.length < 2) return null;

  return (
    <nav aria-labelledby="toc-title" className="mt-10">
      <p id="toc-title" className="font-bold">
        目次
      </p>
      <ol className="mt-2 border-t border-foreground/15">
        {headings.map((heading) => (
          <li key={heading.id} className="border-b border-foreground/15">
            <a href={`#${heading.id}`} className="heading-ja block py-3 hover:underline">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
