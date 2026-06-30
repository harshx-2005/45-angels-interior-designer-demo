import { createFileRoute } from "@tanstack/react-router";
import { FAQ } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — 45 Angels Interior Design" },
      { name: "description", content: "Frequently asked questions about interior design projects with 45 Angels — fees, timelines, scope and process." },
      { property: "og:title", content: "FAQ — 45 Angels Interior Design" },
      { property: "og:description", content: "Common questions about working with our studio." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <section className="pt-40 pb-32 md:pt-52 bg-[var(--cream)]">
      <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">
        <div>
          <Reveal><div className="eyebrow">FAQ</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95]">
              Questions, <em className="not-italic text-accent">answered.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-foreground/70 leading-relaxed">
              Can't find what you need? <a href="mailto:hello@45angels.co.za" className="underline text-accent">Email us</a>.
            </p>
          </Reveal>
        </div>
        <div className="border-t border-border">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left flex items-center justify-between gap-6 py-7 border-b border-border group"
                >
                  <span className="font-display text-xl md:text-2xl">{f.q}</span>
                  {isOpen ? <Minus className="size-5 text-accent shrink-0" /> : <Plus className="size-5 text-accent shrink-0" />}
                </button>
                <div className={`overflow-hidden transition-[max-height,opacity] duration-500 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                  <p className="pb-7 text-foreground/70 leading-relaxed max-w-2xl">{f.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
