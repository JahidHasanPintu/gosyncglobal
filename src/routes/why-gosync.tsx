import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import indCorporate from "@/assets/ind-corporate.jpg.asset.json";
import dispatchCenter from "@/assets/dispatch-center.jpg.asset.json";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { benefits, technology } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/why-gosync")({
  head: () => ({
    meta: seo(
      "Why GoSync | GoSync Global",
      "Transportation-focused, white-label operations support with dedicated professionals, flexible coverage and quality reporting.",
    ),
  }),
  component: WhyGoSync,
});

function WhyGoSync() {
  return (
    <>
      <PageHero
        eyebrow="Why GoSync"
        title="A Better Way to Manage Transportation Operations"
        lead="GoSync Global is built around ground transportation. We bring focused people and structured processes to the work that keeps your reservations, vehicles and passengers in sync."
        image={indCorporate.url}
        imageAlt="Business traveler stepping out of a black SUV at a corporate headquarters"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="The GoSync difference" title="What You Gain by Working With Us" />
          <div className="mt-14 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div key={b.title} className="reveal border-r border-b border-border p-8">
                <div className="flex items-center justify-between">
                  <b.icon className="size-7 text-brand-strong" strokeWidth={1.5} />
                  <span className="font-display text-sm font-bold text-border">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <img
            src={dispatchCenter.url}
            alt="Dispatch control room with operators monitoring city route maps"
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="reveal aspect-3/2 w-full object-cover shadow-elevated"
          />
          <div>
            <SectionHeading
              eyebrow="Technology"
              title="Your Systems. Your Processes. Our People."
              lead="We train our teams to operate within your existing technology environment, including:"
            />
            <ul className="reveal mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {technology.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.98rem] font-medium text-navy">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-strong" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
