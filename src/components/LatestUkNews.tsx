import { UK_ARTICLES, type ArticleItem } from "@/content/articles";
import { publicPath } from "@/lib/public-path";
import { ArrowUpRight } from "lucide-react";

// Share the same ordering with the archive, without mutating the source collection.
export function newestArticles(items: ArticleItem[]) {
  return [...items].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export function LatestUkNews() {
  const latest = newestArticles(UK_ARTICLES)[0];
  if (!latest) return null;
  return (
    <section aria-labelledby="latest-uk-news" className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="latest-uk-news" className="eyebrow">Latest UK news</h2>
      </div>
      <article className="mt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {latest.source}{latest.publishedAt && <> · <time dateTime={latest.publishedAt}>{new Date(`${latest.publishedAt}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" })}</time></>}
        </p>
        <h3 className="mt-3 font-display text-xl leading-snug"><a href={latest.url} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{latest.title}</a></h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{latest.description}</p>
        <a href={latest.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4">Read the article on {latest.source}<ArrowUpRight aria-hidden="true" className="size-4" /><span className="sr-only"> (opens in a new tab)</span></a>
      </article>
      <a href={publicPath("/news/#uk-news")} className="mt-4 inline-flex text-sm font-semibold text-primary underline underline-offset-4">All UK news articles <span aria-hidden="true" className="ml-1">→</span></a>
      <p className="mt-5 text-xs text-muted-foreground">Selected UK stories about children’s digital lives. Newest selected article shown; sources checked before inclusion.</p>
    </section>
  );
}
