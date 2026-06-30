import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — 45 Angels Interior Design" },
      { name: "description", content: "Terms of use for the 45 Angels Interior Design website." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Page,
});

function Page() {
  return (
    <section className="pt-40 pb-32 md:pt-52 bg-[var(--cream)]">
      <div className="container-x max-w-3xl">
        <Reveal><div className="eyebrow">Legal</div></Reveal>
        <Reveal delay={1}><h1 className="mt-6 font-display text-5xl md:text-7xl">Terms of Use</h1></Reveal>
        <Reveal delay={2}>
          <div className="mt-12 space-y-6 text-foreground/80 leading-relaxed">
            <p>By using this website you agree to these terms. The content, photographs and design on this site are the property of 45 Angels Interior Design and may not be reproduced without permission.</p>
            <h2 className="font-display text-2xl mt-10">Project work</h2>
            <p>Every project begins with a written proposal signed by both parties. Nothing on this website constitutes a binding offer or estimate; fees, scope and timelines are confirmed in your proposal.</p>
            <h2 className="font-display text-2xl mt-10">Imagery</h2>
            <p>Photographs of completed projects appear here with our clients' permission. Some renderings shown for illustration are visualisations, not built work.</p>
            <h2 className="font-display text-2xl mt-10">Liability</h2>
            <p>Information on this site is provided in good faith. 45 Angels Interior Design accepts no liability for decisions made solely on the basis of website content.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
