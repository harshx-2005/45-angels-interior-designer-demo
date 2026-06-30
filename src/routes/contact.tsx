import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — 45 Angels Interior Design, Polokwane" },
      { name: "description", content: "Visit our Polokwane studio at 94 Schoeman St, call +27 62 239 7970 or book an interior design consultation online." },
      { property: "og:title", content: "Contact — 45 Angels Interior Design" },
      { property: "og:description", content: "Book a consultation with our Polokwane studio." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="pt-40 pb-12 md:pt-52 md:pb-16 bg-[var(--cream)]">
        <div className="container-x">
          <Reveal><div className="eyebrow">Contact</div></Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-display text-5xl md:text-8xl max-w-5xl leading-[0.95]">
              Let's <em className="not-italic text-accent">begin.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 max-w-2xl text-lg text-foreground/75 leading-relaxed">
              Tell us about your space, your timeline and what you would like to feel when you
              walk in. We respond within two working days.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background pb-32">
        <div className="container-x grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-8"
            >
              {sent ? (
                <div className="border border-accent bg-[var(--cream)] p-10 text-center">
                  <div className="font-display text-3xl text-accent">Thank you.</div>
                  <p className="mt-3 text-foreground/70">We have received your enquiry and will respond shortly.</p>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-6">
                    <Field label="Name" id="name" required />
                    <Field label="Email" id="email" type="email" required />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <Field label="Phone" id="phone" />
                    <Field label="Project location" id="location" placeholder="City, neighbourhood" />
                  </div>
                  <div>
                    <Label>Project type</Label>
                    <select className="mt-3 w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 text-foreground">
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Hospitality</option>
                      <option>Retail</option>
                      <option>Renovation</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <Label>Tell us about your project</Label>
                    <textarea
                      rows={5}
                      className="mt-3 w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 resize-none"
                      placeholder="Scope, timing, budget and anything else we should know."
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--cream)] px-7 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-accent hover:text-[var(--ink)] transition-colors"
                  >
                    Send enquiry
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </>
              )}
            </form>
          </Reveal>

          <Reveal delay={1}>
            <div className="bg-[var(--cream)] p-8 md:p-10 space-y-8">
              <div>
                <div className="eyebrow">Studio</div>
                <div className="mt-4 flex gap-4">
                  <MapPin className="size-5 text-accent shrink-0 mt-1" />
                  <a href="https://maps.app.goo.gl/ZjygUqbyfKudoYro8" target="_blank" rel="noreferrer" className="leading-relaxed hover:text-accent">
                    94 Schoeman St<br />Polokwane Central<br />Polokwane 0700<br />South Africa
                  </a>
                </div>
              </div>
              <div className="border-t border-border pt-6">
                <div className="eyebrow">Speak with us</div>
                <div className="mt-4 space-y-3">
                  <a href="tel:+27622397970" className="flex gap-3 items-center hover:text-accent">
                    <Phone className="size-4 text-accent" /> +27 62 239 7970
                  </a>
                  <a href="mailto:hello@45angels.co.za" className="flex gap-3 items-center hover:text-accent">
                    <Mail className="size-4 text-accent" /> hello@45angels.co.za
                  </a>
                </div>
              </div>
              <div className="border-t border-border pt-6">
                <div className="eyebrow">Hours</div>
                <div className="mt-4 flex gap-3 items-start">
                  <Clock className="size-4 text-accent mt-1" />
                  <div className="text-sm leading-relaxed">
                    Mon–Fri · 09:00 – 17:00<br />
                    Sat · By appointment<br />
                    Sun · Closed
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="container-x mt-20">
          <div className="aspect-[21/9] w-full overflow-hidden border border-border">
            <iframe
              title="45 Angels Studio Location"
              src="https://www.google.com/maps?q=94+Schoeman+St,+Polokwane+Central,+Polokwane,+0700&output=embed"
              className="size-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
function Field({ label, id, type = "text", required, placeholder }: { label: string; id: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <Label>{label}{required && <span className="text-accent ml-1">*</span>}</Label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-3 w-full bg-transparent border-b border-border focus:border-accent outline-none py-3"
      />
    </div>
  );
}
