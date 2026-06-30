import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — 45 Angels Interior Design" },
      { name: "description", content: "How we work: discovery, concept, documentation, build and styling — the 45 Angels design process." },
      { property: "og:title", content: "Process — 45 Angels Interior Design" },
      { property: "og:description", content: "Our five-stage interior design process." },
      { property: "og:url", content: "/process" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
  component: ProcessPage,
});

const STAGES = [
  { n: "01", t: "Discovery", d: "We meet on site, understand the brief, the building and how you actually live. A scope, fee proposal and timeline follow within a week." },
  { n: "02", t: "Concept", d: "Floor plans, materials, mood and 3D massing. Two or three options, presented in person, narrowed down to one direction." },
  { n: "03", t: "Documentation", d: "Detail drawings, joinery, lighting, electrical, plumbing and FF&E schedules — everything a contractor needs to price and build." },
  { n: "04", t: "Build", d: "We tender, appoint and run the trades. Weekly site visits. Snags resolved before handover, not after." },
  { n: "05", t: "Styling", d: "Furniture, lighting, art, ceramics and textiles installed. We photograph the project the week after handover." },
];

function ProcessPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28 bg-[var(--cream)]">
        <div className="container-x">
          <Reveal><div className="eyebrow">Process</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl max-w-5xl leading-[0.95]">
              From sketch to <em className="not-italic text-accent">handover.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-10 max-w-2xl text-lg text-foreground/75 leading-relaxed">
              A five-stage process refined over fourteen years of practice. Clear deliverables,
              clear fees, and one studio accountable for everything in between.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background pb-32">
        <div className="container-x">
          <ol className="border-t border-border">
            {STAGES.map((s, i) => (
              <Reveal key={s.n} delay={i}>
                <li className="grid md:grid-cols-[180px_1fr_auto] gap-6 md:gap-12 py-12 md:py-16 border-b border-border items-start">
                  <div className="font-display text-5xl md:text-7xl text-accent">{s.n}</div>
                  <div>
                    <h2 className="font-display text-3xl md:text-5xl">{s.t}</h2>
                    <p className="mt-5 text-foreground/70 text-lg leading-relaxed max-w-2xl">{s.d}</p>
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:text-right">
                    Stage {i + 1} / {STAGES.length}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
