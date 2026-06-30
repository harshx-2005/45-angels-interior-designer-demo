import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { IMG } from "@/lib/site-data";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — 45 Angels Interior Design" },
      { name: "description", content: "Essays on interior design, material, light and craft from the 45 Angels studio." },
      { property: "og:title", content: "Journal — 45 Angels" },
      { property: "og:description", content: "Essays on interior design and craft." },
      { property: "og:url", content: "/journal" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: JournalPage,
});

const POSTS = [
  { slug: "on-travertine", title: "On Travertine", excerpt: "Why we keep returning to this porous, sun-warmed stone in almost every project.", date: "June 2026", image: IMG.heroLiving, tag: "Material" },
  { slug: "designing-for-polokwane-light", title: "Designing for Polokwane Light", excerpt: "The Limpopo sun is unforgiving. Here is how we plan around it from the first sketch.", date: "May 2026", image: IMG.pBath, tag: "Light" },
  { slug: "the-quiet-kitchen", title: "The Quiet Kitchen", excerpt: "Six rules for kitchens that disappear when you are not using them.", date: "April 2026", image: IMG.pKitchen, tag: "Residential" },
  { slug: "hospitality-detail", title: "What Hospitality Taught Us About Homes", excerpt: "Every restaurant we have built has changed how we think about residential design.", date: "March 2026", image: IMG.pRestaurant, tag: "Hospitality" },
];

function JournalPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28 bg-[var(--cream)]">
        <div className="container-x">
          <Reveal><div className="eyebrow">Journal</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl max-w-5xl leading-[0.95]">
              Notes on design, <em className="not-italic text-accent">light & material.</em>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-background pb-32">
        <div className="container-x grid md:grid-cols-2 gap-10 md:gap-12">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i}>
              <Link to="/journal" className="group block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <div className="mt-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{p.tag}</span><span>·</span><span>{p.date}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl md:text-3xl group-hover:text-accent transition-colors">{p.title}</h2>
                <p className="mt-2 text-foreground/70 leading-relaxed">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
