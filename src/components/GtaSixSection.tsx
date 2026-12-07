const sources = {
  pegi: "https://pegi.info/search-pegi?id=112953",
  rockstar: "https://www.rockstargames.com/VI/out-now",
  apa: "https://www.apa.org/news/press/releases/2020/03/violent-video-games-behavior",
  oxford: "https://www.oii.ox.ac.uk/violent-video-games-found-not-to-be-associated-with-adolescent-aggression/",
  realism: "https://www-users.york.ac.uk/paul.cairns/pubs/Zendle_EntCom18.pdf",
};
const linkClass = "text-primary underline underline-offset-4";

export function GtaSixSection() {
  return (
    <section id="gta-6" aria-labelledby="gta-6-heading" className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6 md:p-8">
      <p className="eyebrow">GTA 6 only · Grand Theft Auto VI</p>
      <h2 id="gta-6-heading" className="mt-3 font-display text-3xl tracking-tight">GTA 6: realistic violence and the risks for minors</h2>
      <p className="mt-3 text-sm text-muted-foreground">Section added and linked sources checked on 6 December 2026. This is a source-based assessment, not a play test or an independent safeguarding review. The GTA V and GTA Online guidance below retains its earlier dates.</p>
      <div className="mt-6 rounded-xl bg-secondary p-5">
        <h3 className="font-display text-xl">Our recommendation: choose a different game for anyone under 18</h3>
        <p className="mt-3">GTA 6 is PEGI 18. Its adult content is sufficient reason to restrict a child’s access; parents do not need to establish that it will cause violent behaviour before setting that boundary. Parental controls do not turn it into a children’s game.</p>
      </div>
      <h3 className="mt-7 font-display text-2xl">What is confirmed about GTA 6?</h3>
      <p className="mt-3 leading-relaxed">Rockstar confirms release on 19 November 2026 for PS5 and Xbox Series X|S. PEGI’s assessment describes realistic, bloody violence with severe injuries, sexual content, drug use and strong language. This is an assessment of GTA 6 itself, not a rating carried over from GTA V. <a href={sources.rockstar} className={linkClass}>Rockstar release information</a> · <a href={sources.pegi} className={linkClass}>PEGI’s GTA 6 content assessment (adult descriptions)</a>.</p>
      <h3 className="mt-7 font-display text-2xl">Why does the realism matter?</h3>
      <p className="mt-3 leading-relaxed">The concern for parents is exposure to detailed depictions of injury and adult situations, rather than simply a game containing combat. Our precautionary advice is to avoid that exposure for minors, including gameplay clips and streams. This is a suitability recommendation based on the content assessment; it is not a prediction that a particular child will become aggressive or suffer lasting harm.</p>
      <h3 className="mt-7 font-display text-2xl">What does reliable research actually say?</h3>
      <p className="mt-3 text-muted-foreground">These sources predate GTA 6. They inform the wider debate; none measures GTA 6’s effects on children.</p>
      <ul className="mt-5 space-y-5">
        <li><a href={sources.apa} className={linkClass}>American Psychological Association: evidence summary (2020)</a><p className="mt-2 leading-relaxed">APA reports a small association between violent game use and aggressive outcomes such as shouting or pushing, while finding insufficient evidence of a causal link to violent behaviour. An association does not show what caused it, and aggression measures should not be treated as evidence of criminal violence.</p></li>
        <li><a href={sources.oxford} className={linkClass}>Oxford Internet Institute: registered adolescent study (2019)</a><p className="mt-2 leading-relaxed">Research involving 1,004 British 14- and 15-year-olds and their carers found no association between violent game engagement and carers’ reports of aggression. The observational study does not settle every possible effect, assess younger children or establish that adult-rated content is suitable.</p></li>
        <li><a href={sources.realism} className={linkClass}>Zendle, Kudenko and Cairns: behavioural realism experiments (2018, PDF)</a><p className="mt-2 leading-relaxed">Two experiments found that more realistic character behaviour did not increase the activation of aggressive concepts. That laboratory measure is different from actual violence, distress or long-term effects in children. The study does not test GTA 6. It challenges a simple claim that more realism must mean more aggression.</p></li>
      </ul>
      <p className="mt-5 font-medium">The evidence supports a clear adult-content boundary. It does not justify claiming that GTA 6’s graphics have been proven to make minors violent.</p>
      <h3 className="mt-7 font-display text-2xl">What parents can do now</h3>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
        <li>Check the exact title: GTA 6, GTA V and GTA Online are different products. Ask whether your child means playing the game or watching clips.</li>
        <li>Use the child’s real age on their console account, restrict adult-rated games and protect adult profiles with a private passcode. Review purchase approval and shared-console access.</li>
        <li>Explain the boundary without blaming the child: “This game includes realistic injuries and adult sexual and drug content. We’re choosing something appropriate for your age.”</li>
        <li>If they have already seen upsetting footage, listen calmly, stop the exposure and ask what troubled them. If distress persists or affects daily life, seek advice from their GP.</li>
      </ul>
      <p className="mt-5 text-sm text-muted-foreground">No child-account settings or GTA 6 online features were tested for this section. Do not assume that GTA Online’s session or chat controls apply to GTA 6.</p>
    </section>
  );
}
