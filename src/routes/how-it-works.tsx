import { createFileRoute, Link } from "@tanstack/react-router";

import flightBoard from "@/assets/flight-board.jpg.asset.json";
import { CtaBand, FlowDiagram, PageHero, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { steps } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: seo(
      "How It Works | GoSync Global",
      "A five-step process for bringing GoSync Global's reservation, dispatch and customer support into your transportation operation.",
    ),
  }),
  component: HowItWorks,
});

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A Clear Path From First Conversation to Daily Operations"
        lead="We follow a structured five-step process so your support team is prepared, aligned with your standards and ready before handling live work."
        image={flightBoard.url}
        imageAlt="Airport terminal concourse with a departures board"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="The process"
              title="Five Steps to a Synchronized Operation"
              lead="Each step is carried out together with your managers, so nothing is left to assumption."
            />
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative flex gap-7 pb-12 last:pb-0">
                {i < steps.length - 1 ? (
                  <span className="absolute top-14 bottom-0 left-7 w-px bg-border" aria-hidden />
                ) : null}
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center bg-navy font-display text-xl font-extrabold text-navy-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1">
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            tone="dark"
            eyebrow="Once you are live"
            title="How Each Trip Flows Through Your Support Team"
            lead="Your customers contact your company as usual. Our team handles the request in your name and inside your systems, through to the completed trip."
          />
          <div className="mt-16 border border-navy-line bg-navy-deep/60 p-8 sm:p-12">
            <FlowDiagram />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
