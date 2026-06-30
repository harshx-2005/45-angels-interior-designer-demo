import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES, IMG } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — 45 Angels Interior Design" },
      { name: "description", content: "Residential, commercial, hospitality, 3D visualization, lighting and renovation services from 45 Angels Interior Design." },
      { property: "og:title", content: "Services — 45 Angels Interior Design" },
      { property: "og:description", content: "Sixteen interior design disciplines under one roof." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-28 bg-[var(--ink)] text-[var(--cream)] overflow-hidden">
        <img src={IMG.pBedroom} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] to-transparent" />
        <div className="relative container-x">
          <Reveal><div className="eyebrow !text-accent">Services</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl max-w-5xl leading-[0.95]">
              Sixteen disciplines, <em className="not-italic text-accent">one studio.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-10 max-w-2xl text-lg text-white/70 leading-relaxed">
              From a single bathroom to a full hotel, every brief is treated with the same
              architectural discipline and the same hand on the detail.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 border-t border-border">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i % 6}>
              <div className="group p-8 md:p-10 border-b border-r border-border h-full hover:bg-[var(--cream)] transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-muted-foreground font-mono tabular-nums">{String(i + 1).padStart(2, "0")}</div>
                  <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
                <h2 className="mt-10 font-display text-2xl md:text-[26px] leading-tight">{s.title}</h2>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{s.short}</p>
                <p className="mt-4 text-sm text-foreground/70 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[var(--cream)] py-24 md:py-32">
        <div className="container-x text-center">
          <Reveal><h2 className="font-display text-4xl md:text-6xl max-w-3xl mx-auto">Have a brief? <em className="not-italic text-accent">We're listening.</em></h2></Reveal>
          <Reveal delay={1}>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--cream)] px-7 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-accent hover:text-[var(--ink)] transition-colors">
              Request a proposal
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
