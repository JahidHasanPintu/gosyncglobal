import { createFileRoute, Link } from "@tanstack/react-router";

import dispatchCenter from "@/assets/dispatch-center.jpg.asset.json";
import { CtaBand, PageHero, SectionHeading, ServiceCard } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { engagementModels, services } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: seo(
      "Services | GoSync Global",
      "Reservation management, dispatch coordination, chauffeur support, passenger support, airport support, after-hours coverage and back-office operations for transportation companies.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Comprehensive Support for Every Stage of the Journey"
        lead="From the first booking request to the completed trip, GoSync Global supports the operational work that keeps transportation businesses running."
        image={dispatchCenter.url}
        imageAlt="Dispatch control room with operators monitoring city route maps"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </PageHero>

      <section className="bg-mist py-24 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="What we do" title="Seven Services, One Coordinated Operation" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="Engagement models"
            title="Flexible Ways to Work Together"
            lead="Each service can be delivered through the operating model that suits your business."
          />
          <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
            {engagementModels.map((m) => (
              <div key={m.title} className="reveal flex flex-col bg-card p-7">
                <m.icon className="size-7 text-brand-strong" strokeWidth={1.5} />
                <h3 className="mt-6 text-lg leading-snug font-bold">{m.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
