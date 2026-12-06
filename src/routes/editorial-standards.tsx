import { createFileRoute } from "@tanstack/react-router";
import { publicPath } from "@/lib/public-path";

export const Route = createFileRoute("/editorial-standards")({
  component: EditorialStandards,
  head: () => ({
    meta: [
      { title: "Editorial standards and review process — Parent Tech Safety" },
      {
        name: "description",
        content:
          "Who is responsible for Parent Tech Safety, how sources and dates are used, and how corrections and independent reviews are handled.",
      },
    ],
  }),
});
function EditorialStandards() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-20">
      <p className="eyebrow">Accountability and sources</p>
      <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">
        How our guidance is prepared and checked
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">
        Parents should be able to see who is responsible for a guide, what has been checked and what
        still needs specialist input.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Editorial standards updated <time dateTime="2026-11-26">26 November 2026</time>. This date
        applies to this process page, not every guide.
      </p>
      <nav
        aria-label="On this page"
        className="mt-6 flex flex-wrap gap-4 text-sm font-semibold underline underline-offset-4"
      >
        <a href="#responsibility">Who is responsible</a>
        <a href="#sources">Sources</a>
        <a href="#dates">Review dates</a>
        <a href="#independent-review">Independent review</a>
        <a href="#corrections">Corrections</a>
        <a href="#maintenance">Keeping guidance current</a>
      </nav>
      <section id="responsibility" className="mt-10">
        <h2 className="font-display text-3xl">Who is responsible</h2>
        <p className="mt-4">
          Parent Tech Safety is the editorial identity used on the guides. Thomas Tinker owns and
          publishes the website and is responsible for publication and corrections.{" "}
          <a className="underline" href={publicPath("/about/#publisher")}>
            Read the publisher profile
          </a>
          .
        </p>
        <p className="mt-3">
          This is an educational resource. The publisher profile does not claim safeguarding,
          clinical or regulatory accreditation. Citing a specialist organisation does not mean that
          organisation has reviewed or endorsed this website.
        </p>
      </section>
      <section id="sources" className="mt-10">
        <h2 className="font-display text-3xl">How sources are used</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li>
            Use the original platform documentation for account rules and settings, official
            services for their reporting routes, and relevant regulators or specialist organisations
            for safety guidance.
          </li>
          <li>
            Link research to its original study or report where possible. Distinguish observational
            associations, reviews, expert opinion and individual incidents; avoid presenting any of
            these as proof of a cause they did not establish.
          </li>
          <li>
            Keep age eligibility, content ratings and suitability separate. A safety setting does
            not make every experience suitable for a child.
          </li>
          <li>
            Retain uncertainty and conflicting evidence. Label a point as unverified, qualify it or
            remove it when reliable support is unavailable.
          </li>
          <li>
            Describe a video’s publisher and purpose. A YouTube search link is not a verified
            tutorial or evidence that its results have been reviewed.
          </li>
        </ul>
      </section>
      <section id="dates" className="mt-10">
        <h2 className="font-display text-3xl">What review dates mean</h2>
        <dl className="mt-5 space-y-5">
          <div>
            <dt className="font-semibold">Content or editorial update</dt>
            <dd className="mt-1 text-muted-foreground">
              A change to wording, structure or selected facts. Read the accompanying scope; it does
              not mean all claims or settings were rechecked.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Source or reporting-link check</dt>
            <dd className="mt-1 text-muted-foreground">
              A documented check of the named source or route on the stated date. A working link
              alone does not establish that our interpretation is correct.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Independent safeguarding review</dt>
            <dd className="mt-1 text-muted-foreground">
              A qualified person’s review of a specified version and scope. This will be named and
              dated only after it is completed, corrections are resolved and the reviewer agrees to
              the attribution.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Device and account test</dt>
            <dd className="mt-1 text-muted-foreground">
              A hands-on check recording the device, software version, account type, steps and
              limitations. A source-based walkthrough is not a device test.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Review information update</dt>
            <dd className="mt-1 text-muted-foreground">
              An update to the record of who did what. It does not renew the guide’s source-check or
              professional-review date.
            </dd>
          </div>
        </dl>
      </section>
      <section
        id="independent-review"
        className="mt-10 rounded-2xl border border-border bg-secondary p-6"
      >
        <h2 className="font-display text-2xl">Independent review status</h2>
        <p className="mt-4">
          Independent safeguarding and clinical review have not been completed. No independent
          reviewer has been appointed or attributed in this update. The guides show this status
          openly.
        </p>
        <p className="mt-3">
          The first proposed review covers Get Help and guides involving unfamiliar contact,
          anonymous or random messaging, and AI companions. A safeguarding review and a clinical
          review are different scopes; one should not be presented as the other.
        </p>
        <p className="mt-3">
          Before naming a reviewer, verify their relevant experience and credentials, record any
          conflicts of interest and agree the pages, version, review date and public description of
          their role. Profiles will identify only work that person actually completed.
        </p>
      </section>
      <section id="corrections" className="mt-10">
        <h2 className="font-display text-3xl">Corrections and questions about the website</h2>
        <p className="mt-4">
          For an inaccurate statement, broken link or technical issue, email{" "}
          <a className="font-semibold underline" href="mailto:webhelp@parenttechsafety.co.uk">
            webhelp@parenttechsafety.co.uk
          </a>
          . Include the page URL, the wording or link concerned and an official source if you have
          one.
        </p>
        <p className="mt-3">
          Do not send children’s messages, images or identifying details. This address is for
          website corrections, not safeguarding casework or urgent support.{" "}
          <a className="underline" href={publicPath("/help/")}>
            Use Get Help for support and reporting routes
          </a>
          .
        </p>
        <p className="mt-3">
          The correction process is to assess the concern, check the relevant sources and amend,
          qualify or withdraw unsupported guidance. Substantive corrections should record what
          changed and why. A typo or layout change should not be labelled a fresh safety review. We
          do not promise a response time.
        </p>
      </section>
      <section id="maintenance" className="mt-10">
        <h2 className="font-display text-3xl">Keeping guidance current</h2>
        <p className="mt-4">
          Our planned review cycle prioritises help and reporting routes, sensitive guidance and
          frequently changing platform controls. These are maintenance targets, not a claim that
          scheduled checks have already happened.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li>
            Help and sensitive guidance: target a check at least every three months, and sooner
            after a relevant service or policy change.
          </li>
          <li>
            App and setup guides: target a check at least every six months, and after significant
            changes to account rules or settings.
          </li>
          <li>
            Dictionary and research framing: target a check at least every six months; retain
            original publication dates and uncertainty.
          </li>
          <li>
            If a material concern is unresolved, make the limitation visible and prioritise
            correction or withdrawal. Do not move a review date forward without recording the work.
          </li>
        </ul>
      </section>
      <p className="mt-10 text-sm text-muted-foreground">
        The guides provide general information and link to services with their own responsibilities.
        They do not replace advice about an individual child or a professional assessment.
      </p>
    </div>
  );
}
