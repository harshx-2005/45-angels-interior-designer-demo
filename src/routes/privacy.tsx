import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — 45 Angels Interior Design" },
      { name: "description", content: "How 45 Angels Interior Design collects and uses information." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Page,
});

function Page() {
  return (
    <section className="pt-40 pb-32 md:pt-52 bg-[var(--cream)]">
      <div className="container-x max-w-3xl">
        <Reveal><div className="eyebrow">Legal</div></Reveal>
        <Reveal delay={1}>
          <h1 className="mt-6 font-display text-5xl md:text-7xl">Privacy Policy</h1>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-12 space-y-6 text-foreground/80 leading-relaxed">
            <p>This page is maintained by 45 Angels Interior Design to explain what information we collect when you contact us, visit our website or engage our services.</p>
            <h2 className="font-display text-2xl mt-10">Information we collect</h2>
            <p>When you submit a contact form we collect your name, email address, phone number and the details you choose to share about your project.</p>
            <h2 className="font-display text-2xl mt-10">How we use it</h2>
            <p>We use this information only to respond to your enquiry, prepare a proposal and communicate about a potential project. We do not sell or share your information with third parties.</p>
            <h2 className="font-display text-2xl mt-10">Retention</h2>
            <p>Enquiry data is retained for as long as the project conversation is active, plus seven years for active client records as required by South African law.</p>
            <h2 className="font-display text-2xl mt-10">Your rights</h2>
            <p>You can request a copy of, correction to, or deletion of your information by emailing <a className="underline text-accent" href="mailto:hello@45angels.co.za">hello@45angels.co.za</a>.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
