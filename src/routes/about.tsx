import { WebsiteSupportNotice } from "@/components/WebsiteSupportNotice";
import { publicPath } from "@/lib/public-path";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Parent Tech Safety" },
      { name: "description", content: "An independent, plain-English online safety hub for parents and carers. How we write, review and source our guidance." },
    ],
  }),
});

const PRINCIPLES = [
  { t: "Balance and better use", d: "We help families make thoughtful choices about technology, with room for learning, creativity and connection alongside sleep, movement and time together." },
  { t: "Trusted sources first", d: "Guidance is based on reputable child protection organisations, regulators, medical bodies and platform safety documentation." },
  { t: "No fear without action", d: "If we name a risk, we tell you what to do about it. Same page, same scroll." },
  { t: "Age-specific advice", d: "What helps a 7-year-old isn’t what helps a 16-year-old. Age guides distinguish the needs of younger children and teenagers." },
  { t: "Trust over surveillance", d: "We encourage conversation with your child alongside appropriate device controls." },
  { t: "Clear escalation routes", d: "Where harm is serious, we point straight to the right reporting service." },
  { t: "Reviewed openly", d: "Dates describe the checks completed. A wording review is not a clinical review or proof that every platform setting is current." },
];

function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="eyebrow">About</p>
      <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight md:text-6xl">
        Calm, practical, parent-first.
      </h1>
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
        Parent Tech Safety is an independent, plain-English online safety
        resource for parents and carers. It brings together practical information
        to help families understand children’s digital lives, start conversations
        and know where to turn when they need help.
      </p>

      <section id="publisher" className="mt-10" aria-labelledby="why-thomas-created-this">
        <h2 id="why-thomas-created-this" className="font-display text-3xl tracking-tight">Why Thomas created this guide</h2>
        <p className="mt-4 text-muted-foreground">
          Thomas Tinker is a parent and works in the digital space. He created
          this guide to raise awareness of the issues families can face online
          and make useful information easier for other parents to find.
        </p>
        <dl className="mt-5 grid gap-4 rounded-2xl border border-border bg-card p-5 text-sm sm:grid-cols-2">
          <div><dt className="font-semibold">Name and role</dt><dd className="mt-1 text-muted-foreground">Thomas Tinker · Owner and publisher</dd></div>
          <div><dt className="font-semibold">Relevant background</dt><dd className="mt-1 text-muted-foreground">A parent working in the digital space. This is not a safeguarding or clinical qualification.</dd></div>
          <div><dt className="font-semibold">Responsibility</dt><dd className="mt-1 text-muted-foreground">Publication, editorial decisions and website corrections.</dd></div>
          <div><dt className="font-semibold">Independent specialist review</dt><dd className="mt-1 text-muted-foreground">Not completed; no independent expert is attributed to the guides.</dd></div>
        </dl>
        <p className="mt-4"><a className="font-semibold underline underline-offset-4" href={publicPath("/editorial-standards/")}>Read our editorial standards and review process</a></p>
        <p className="mt-4 text-muted-foreground">
          His aim is to help parents feel better informed and more comfortable
          talking with their children about technology. The guide brings together
          sources, practical steps and links to organisations that can offer
          specialist support when it is needed.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="technology-and-balance">
        <h2 id="technology-and-balance" className="font-display text-3xl tracking-tight">Understanding technology and finding balance</h2>
        <p className="mt-4 text-muted-foreground">
          This guide is here to help parents understand technology and use it
          better with their children, not to encourage a blanket ban. Technology
          can be part of learning, creating, playing and keeping in touch.
        </p>
        <p className="mt-4 text-muted-foreground">
          Balance matters. We encourage families to make room for sleep, movement,
          schoolwork, friendships and time together, and to notice when screen use
          starts taking their place. What a child is doing online, their age and
          how it fits into their day all deserve attention alongside the hours spent.
        </p>
        <p className="mt-4 text-muted-foreground">
          The aim is to build understanding and agree sensible boundaries together,
          so children can enjoy technology and learn to use it responsibly.
        </p>
      </section>

      <WebsiteSupportNotice />
      <h2 className="mt-16 font-display text-3xl tracking-tight">How we write</h2>
      <div className="mt-6 space-y-5">
        {PRINCIPLES.map((p) => (
          <div key={p.t} className="rounded-2xl border border-border bg-card p-5">
            <p className="font-display text-lg font-semibold">{p.t}</p>
            <p className="mt-1.5 text-sm text-muted-foreground">{p.d}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 border-t border-border pt-8">
        <h2 className="font-display text-3xl tracking-tight">Recorded review history</h2>
        <p className="mt-4 text-muted-foreground">The dates below describe different work. Publishing a feature or updating review information does not mean every safety claim has been independently checked.</p>
        <p className="mt-4 text-muted-foreground">On 21 September 2026 we reviewed official help and reporting routes, app guidance, screen-time evidence and setup checklists. We corrected unsupported statistics and removed evidence summaries we could not substantiate. This is a source-based editorial review, not a test of every app setting or a guarantee that every claim is current. The glossary explains possible meanings; its examples do not measure popularity or establish anyone’s intentions.</p>
        <p className="mt-4 text-muted-foreground">This pilot has not been independently reviewed by a safeguarding or clinical professional. Follow the linked official services for individual advice and check current platform instructions before changing settings.</p>
        <p className="mt-4 text-muted-foreground">This site is owned and published by Thomas Tinker. It is an educational guide for parents and carers, not a personal advice or reporting service.</p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-muted-foreground">
          <li>4 November 2026: selected GTA, Fortnite, Roblox, Minecraft and iPhone answers were revised with linked source notes.</li>
          <li>19 November 2026: other age, app and checklist guidance received an editorial update; specific checks are described on each page.</li>
          <li>22 November 2026: 16 retired or broken resource links were replaced across 11 app guides. This was a resource-link update, not a complete review of those guides.</li>
          <li>23 November 2026: search, app filters and concern navigation were added. This was a navigation update.</li>
          <li>26 November 2026: publisher and review-status information was prepared, with an independent-review brief. No expert approval or new device test is claimed.</li>
        </ul>
      </section>
      <h2 className="mt-16 font-display text-3xl tracking-tight">What we don’t do</h2>
      <ul className="mt-5 space-y-2.5 text-base text-muted-foreground">
        <li>— Name and shame children, parents or platforms.</li>
        <li>— Republish explicit, harmful or sensational content.</li>
        <li>— Diagnose your child or replace professional help.</li>
        <li>— Send messages entered in the explainer to an AI service.</li>
      </ul>
    </div>
  );
}
