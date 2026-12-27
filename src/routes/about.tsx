import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Handshake, ShieldCheck, Target } from "lucide-react";

import operationsDesk from "@/assets/operations-desk.jpg.asset.json";
import indBlackcar from "@/assets/ind-blackcar.jpg.asset.json";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About Us | GoSync Global",
      "GoSync Global is a specialized reservation and operations support company helping transportation businesses deliver exceptional passenger experiences.",
    ),
  }),
  component: About,
});

const pillars = [
  {
    title: "Dedicated professionals",
    text: "Support teams who learn your business and represent it with care.",
    icon: Handshake,
  },
  {
    title: "Structured processes",
    text: "Documented procedures so every reservation and trip is handled the same way.",
    icon: Compass,
  },
  {
    title: "Technology-enabled workflows",
    text: "Work carried out inside your systems, with clear records and reporting.",
    icon: ShieldCheck,
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Built for Better Transportation Operations"
        lead="GoSync Global is a specialized reservation and operations support company focused on helping transportation businesses deliver exceptional passenger experiences."
        image={indBlackcar.url}
        imageAlt="Black executive sedan driving through a downtown financial district"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="What we believe" title="Reliable Transportation Starts Behind the Scenes" />
            <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                We believe that reliable transportation depends on effective communication,
                accurate reservations, organized schedules and responsive customer service.
              </p>
              <p>
                Our approach combines dedicated professionals, structured operational processes
                and technology-enabled workflows to support transportation businesses.
              </p>
              <p>
                We work as a white-label extension of your team, so your customers experience one
                company and one standard of service: yours.
              </p>
            </div>
          </div>
          <img
            src={operationsDesk.url}
            alt="Operations coordinator managing reservations on two monitors"
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="reveal aspect-3/2 w-full object-cover shadow-elevated"
          />
        </div>
      </section>

      <section className="bg-navy py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
          <Target className="size-14 text-brand-light" strokeWidth={1.2} />
          <div className="reveal">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-brand-light uppercase">
              Our mission
            </p>
            <p className="mt-5 max-w-4xl font-display text-2xl leading-snug font-bold text-navy-foreground sm:text-3xl lg:text-4xl">
              To empower transportation companies through reliable, professional operational
              support, so they can focus on growth while every reservation and every ride stays
              in sync.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Our approach" title="People, Process and Technology Working Together" />
          <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="reveal bg-card p-9">
                <p.icon className="size-8 text-brand-strong" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
