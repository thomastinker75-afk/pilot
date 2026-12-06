import { getReviewRecord, REVIEW_INFORMATION_LABEL } from "@/content/review-records";
import { publicPath } from "@/lib/public-path";

export function GuideAccountability({ path }: { path: string }) {
  const record = getReviewRecord(path);
  if (!record) return null;
  return (
    <section
      aria-label="Editorial responsibility and review status"
      className="mt-6 rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <p>
          Prepared by{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href={publicPath("/editorial-standards/#responsibility")}
          >
            Parent Tech Safety
          </a>
        </p>
        <p>
          Published by{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href={publicPath("/about/#publisher")}
          >
            Thomas Tinker
          </a>
        </p>
      </div>
      <p className="mt-3 text-sm">
        <span className="font-semibold">
          {path === "/help/"
            ? "Reporting-link check recorded"
            : path === "/glossary/"
              ? "Wording review"
              : path === "/news/"
                ? "References and framing updated"
                : "Content updated"}
          :
        </span>{" "}
        <time dateTime={record.contentDate}>{record.dateLabel}</time>
      </p>
      <details className="mt-4 border-t border-border pt-3">
        <summary className="cursor-pointer text-sm font-semibold">
          Review status and what the date means
        </summary>
        <p className="mt-3 text-sm text-muted-foreground">{record.dateMeaning}</p>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Independent safeguarding review</dt>
            <dd className="mt-1 text-muted-foreground">
              Not completed. No independent reviewer is named for this guide.
            </dd>
          </div>
          {record.deviceRelevant && (
            <div>
              <dt className="font-semibold">Device and account testing</dt>
              <dd className="mt-1 text-muted-foreground">
                No hands-on device or child-account test is recorded for this guide.
              </dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">Source checks</dt>
            <dd className="mt-1 text-muted-foreground">
              Follow the dated source notes and references in this guide. A content update does not
              revalidate every source or setting.
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">
          Review information updated {REVIEW_INFORMATION_LABEL}. This records the review status; it
          is not a new safeguarding or source check.
        </p>
        <a
          className="mt-3 inline-block text-sm font-semibold underline underline-offset-4"
          href={publicPath("/editorial-standards/")}
        >
          How we write, check and correct guidance
        </a>
      </details>
    </section>
  );
}
