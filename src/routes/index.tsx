import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { IMG, PROJECTS, SERVICES, TESTIMONIALS } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "45 Angels Interior Design — Luxury Interiors, Polokwane" },
      { name: "description", content: "An interior design studio in Polokwane crafting considered residential, commercial and hospitality interiors across South Africa." },
      { property: "og:title", content: "45 Angels Interior Design — Polokwane" },
      { property: "og:description", content: "Considered, architectural interiors across South Africa." },
      { property: "og:image", content: "/og-home.jpg" },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: IMG.heroLiving } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "InteriorDesignBusiness",
          name: "45 Angels Interior Design",
          image: "/og-home.jpg",
          telephone: "+27622397970",
          address: {
            "@type": "PostalAddress",
            streetAddress: "94 Schoeman St",
            addressLocality: "Polokwane Central",
            addressRegion: "Limpopo",
            postalCode: "0700",
            addressCountry: "ZA",
          },
          areaServed: "South Africa",
        }),
      },
    ],
  }),
  component: Home,
});

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[var(--ink)] text-[var(--cream)]">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src={IMG.heroLiving}
          alt="Luxury living room interior with travertine fireplace and bouclé sofa"
          className="size-full object-cover animate-ken"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 container-x h-full flex flex-col justify-end pb-24 md:pb-32">
        <div className="max-w-5xl">
          <Reveal>
            <div className="eyebrow !text-accent">Interior Design Studio · Polokwane</div>
          </Reveal>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95]">
            <Reveal delay={1}><span className="block">Quiet spaces,</span></Reveal>
            <Reveal delay={2}><span className="block italic text-accent">deeply considered.</span></Reveal>
          </h1>
          <Reveal delay={3}>
            <p className="mt-8 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">
              45 Angels designs residential, commercial and hospitality interiors with restraint,
              warmth and architectural rigour — for clients who value the long view.
            </p>
          </Reveal>
          <Reveal delay={4}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-3 bg-[var(--cream)] text-[var(--ink)] px-7 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-accent transition-colors">
                Book consultation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/portfolio" className="link-underline text-[12px] uppercase tracking-[0.22em] py-4">
                View portfolio
              </Link>
            </div>
          </Reveal>
        </div>
      </motion.div>

      <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/60">
        <span className="hairline !bg-white/40" />
        Scroll
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Residential", "Hospitality", "Commercial", "Retail", "Hotels", "Restaurants", "Renovation"];
  return (
    <div className="bg-[var(--ink)] text-[var(--cream)] py-10 overflow-hidden border-y border-white/5">
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
        {[...words, ...words, ...words].map((w, i) => (
          <div key={i} className="flex items-center gap-16 font-display text-3xl md:text-5xl">
            <span>{w}</span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="bg-[var(--cream)] py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24 items-start">
        <Reveal>
          <div className="eyebrow">The Studio</div>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
            A studio of <em className="text-accent not-italic">interior architects</em>,
            craftspeople and curators.
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <div className="space-y-6 text-foreground/80 text-base md:text-lg leading-relaxed">
            <p>
              Based in Polokwane, 45 Angels works across South Africa on a small, deliberate
              number of projects each year — homes, restaurants, hotels and headquarters
              for clients who care about how a space feels at 7am and at 7pm.
            </p>
            <p>
              We design from first principles: light, proportion, material and ritual. The
              palette is restrained. The detail is unforgiving. The result is calm.
            </p>
            <Link to="/about" className="inline-flex items-center gap-3 mt-4 link-underline text-[12px] uppercase tracking-[0.2em] font-medium">
              About the studio <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesPreview() {
  const featured = SERVICES.slice(0, 6);
  return (
    <section className="bg-background py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <Reveal>
            <div className="eyebrow">Services</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl max-w-2xl leading-[1.05]">
              Sixteen disciplines under one roof.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <Link to="/services" className="link-underline text-[12px] uppercase tracking-[0.2em]">
              All services
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-border">
          {featured.map((s, i) => (
            <Reveal key={s.slug} delay={i}>
              <Link
                to="/services"
                className="group block border-b border-r border-border p-8 md:p-10 hover:bg-[var(--cream)] transition-colors h-full"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-muted-foreground font-mono tabular-nums">0{i + 1}</div>
                  <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="mt-10 font-display text-2xl md:text-[28px] leading-tight">{s.title}</h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{s.short}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  const feature = PROJECTS.slice(0, 4);
  return (
    <section className="bg-[var(--cream)] py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <Reveal>
            <div className="eyebrow">Selected work</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl max-w-2xl leading-[1.05]">
              Recent <em className="not-italic text-accent">projects.</em>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <Link to="/portfolio" className="link-underline text-[12px] uppercase tracking-[0.2em]">
              Full portfolio
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {feature.map((p, i) => {
            const layouts = [
              "md:col-span-7 aspect-[4/3]",
              "md:col-span-5 aspect-[3/4]",
              "md:col-span-5 aspect-[3/4]",
              "md:col-span-7 aspect-[4/3]",
            ];
            return (
              <Reveal key={p.slug} delay={i} className={layouts[i]}>
                <Link to="/portfolio" className="group block size-full relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-[var(--cream)]">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/70">
                      <span>{p.category}</span><span>·</span><span>{p.location}</span><span>·</span><span>{p.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl md:text-3xl">{p.title}</h3>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { n: "120+", l: "Projects delivered" },
    { n: "14", l: "Years of practice" },
    { n: "9", l: "Provinces served" },
    { n: "100%", l: "Studio-managed" },
  ];
  return (
    <section className="bg-[var(--ink)] text-[var(--cream)] py-24 md:py-32">
      <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
        {items.map((it, i) => (
          <Reveal key={i} delay={i}>
            <div className="font-display text-5xl md:text-7xl text-accent">{it.n}</div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.25em] text-white/60">{it.l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="bg-background py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={IMG.materials} alt="Materials palette flat lay" loading="lazy" className="size-full object-cover" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <div className="eyebrow">Philosophy</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
              Material first. <em className="not-italic text-accent">Everything else follows.</em>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-8 text-foreground/75 text-lg leading-relaxed">
              We begin every project with material — travertine, oak, plaster, brushed brass,
              linen. These are the elements that meet the body and age beautifully. Layout,
              joinery and lighting are designed to honour them.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-10">
            {[
              ["Restraint", "Considered, not crowded."],
              ["Craft", "Local artisans, exacting brief."],
              ["Permanence", "Built to be lived with for decades."],
              ["Light", "Daylight first, layered after."],
            ].map(([t, s], i) => (
              <Reveal key={t} delay={i}>
                <div>
                  <div className="font-display text-xl">{t}</div>
                  <div className="text-sm text-muted-foreground mt-2">{s}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-[var(--cream)] py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <div className="eyebrow text-center">Words from our clients</div>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 gap-8 md:gap-12">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i}>
              <figure className="bg-background p-10 md:p-12 h-full border border-border">
                <div className="font-display text-accent text-5xl leading-none">"</div>
                <blockquote className="mt-4 font-display text-xl md:text-2xl leading-snug text-foreground/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.name} · {t.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--cream)] py-28 md:py-40">
      <div className="absolute inset-0 opacity-30">
        <img src={IMG.pHotel} alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-[var(--ink)]/70" />
      </div>
      <div className="relative container-x text-center">
        <Reveal>
          <div className="eyebrow !text-accent">Begin</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-6 font-display text-5xl md:text-8xl leading-[0.95]">
            Let's design <em className="not-italic text-accent">something quiet</em><br />and unforgettable.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-12 flex flex-wrap justify-center items-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-3 bg-[var(--cream)] text-[var(--ink)] px-8 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-accent transition-colors">
              Book a consultation <ArrowRight className="size-4" />
            </Link>
            <a href="tel:+27622397970" className="inline-flex items-center gap-3 border border-white/30 px-8 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:border-accent hover:text-accent transition-colors">
              <Phone className="size-4" /> +27 62 239 7970
            </a>
          </div>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-12 inline-flex items-center gap-2 text-sm text-white/60">
            <MapPin className="size-4 text-accent" />
            94 Schoeman St, Polokwane Central
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <ServicesPreview />
      <FeaturedWork />
      <Stats />
      <Philosophy />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
