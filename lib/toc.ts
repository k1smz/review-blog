import { toPlainText } from "@/lib/format";

export function getHeadings(html: string) {
  return [...html.matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>(.*?)<\/h2>/g)].map(([, id, inner]) => ({
    id,
    text: toPlainText(inner),
  }));
}