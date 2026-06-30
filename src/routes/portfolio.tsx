import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — 45 Angels Interior Design" },
      { name: "description", content: "Selected residential, commercial, hospitality and retail interior design projects by 45 Angels." },
      { property: "og:title", content: "Portfolio — 45 Angels Interior Design" },
      { property: "og:description", content: "Selected interior design projects across South Africa." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const CATEGORIES = ["All", "Residential", "Commercial", "Hospitality", "Retail"] as const;

function PortfolioPage() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 bg-[var(--cream)]">
        <div className="container-x">
          <Reveal><div className="eyebrow">Portfolio</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl max-w-5xl leading-[0.95]">
              Selected <em className="not-italic text-accent">work.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-12 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] rounded-full border transition-colors ${
                    active === c
                      ? "bg-[var(--ink)] text-[var(--cream)] border-[var(--ink)]"
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background pb-32">
        <div className="container-x grid md:grid-cols-2 gap-6 md:gap-10">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={i % 4} className={i % 3 === 0 ? "md:col-span-2" : ""}>
              <Link to="/portfolio" className="group block relative overflow-hidden">
                <div className={`overflow-hidden ${i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{p.category} · {p.location} · {p.year}</div>
                    <h2 className="mt-3 font-display text-2xl md:text-3xl">{p.title}</h2>
                    <p className="mt-2 text-sm text-foreground/70 max-w-md">{p.description}</p>
                  </div>
                  <ArrowUpRight className="size-6 shrink-0 mt-2 text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
