import { createFileRoute, Link } from "@tanstack/react-router";
import { IMG } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — 45 Angels Interior Design" },
      { name: "description", content: "Meet 45 Angels Interior Design — a Polokwane studio crafting calm, considered interiors across South Africa." },
      { property: "og:title", content: "About — 45 Angels Interior Design" },
      { property: "og:description", content: "A Polokwane studio crafting calm, considered interiors across South Africa." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28 bg-[var(--cream)]">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow">About the studio</div>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl leading-[0.95] max-w-5xl">
              We design <em className="not-italic text-accent">calm interiors</em> for people who plan to stay.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-10 max-w-2xl text-lg text-foreground/75 leading-relaxed">
              45 Angels is a small interior design studio based in Polokwane. We work across South
              Africa on residential, commercial and hospitality projects — usually no more than
              eight at a time. We are obsessive about material, proportion and the quiet detail.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <Reveal>
            <img src={IMG.studio} alt="45 Angels studio" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </Reveal>
          <div className="space-y-6 text-foreground/80 text-lg leading-relaxed">
            <Reveal><div className="eyebrow">Practice</div></Reveal>
            <Reveal delay={1}><h2 className="font-display text-4xl md:text-5xl">A studio, not a factory.</h2></Reveal>
            <Reveal delay={2}><p>Founded in Polokwane, we have spent more than a decade refining a quiet, architectural language. Our work has appeared in private residences across Limpopo, Gauteng and the Western Cape, and in restaurants and hotels nationally.</p></Reveal>
            <Reveal delay={3}><p>We are intentionally small. The principal designer leads every project from first sketch through final styling. Nothing is outsourced to a junior you have never met.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--cream)] py-24 md:py-32">
        <div className="container-x">
          <Reveal><div className="eyebrow !text-accent">Principles</div></Reveal>
          <Reveal delay={1}><h2 className="mt-6 font-display text-4xl md:text-6xl max-w-3xl">Five things we believe.</h2></Reveal>
          <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              ["Less, but better.", "We will always remove before we add. A space should breathe."],
              ["Material is the brief.", "We start with stone, wood and fabric — not with mood boards."],
              ["Light is structural.", "Daylight is the first decision. Electric light is the second."],
              ["Detail is honesty.", "A clean reveal, an honest joint, a well-made handle."],
              ["The long view.", "We design for the home as it will be in twenty years."],
              ["Quiet luxury.", "Beautiful work does not announce itself."],
            ].map(([t, s], i) => (
              <Reveal key={t} delay={i}>
                <div className="border-t border-white/10 pt-6">
                  <div className="font-display text-2xl md:text-3xl text-accent">0{i + 1}</div>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl">{t}</h3>
                  <p className="mt-3 text-white/65">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream)] py-24 md:py-32">
        <div className="container-x text-center">
          <Reveal><h2 className="font-display text-4xl md:text-6xl max-w-3xl mx-auto">Want to talk about a project?</h2></Reveal>
          <Reveal delay={1}>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--cream)] px-7 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-accent hover:text-[var(--ink)] transition-colors">
              Start a conversation <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
