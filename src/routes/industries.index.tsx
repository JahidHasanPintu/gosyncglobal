import { createFileRoute, Link } from "@tanstack/react-router";

import indAirport from "@/assets/ind-airport.jpg.asset.json";
import { CtaBand, IndustryCard, PageHero, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { industries } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: seo(
      "Industries We Serve | GoSync Global",
      "Operations support for limousine, black car, airport, airline crew, shuttle, charter, corporate, affiliate network and event transportation providers.",
    ),
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Designed for the Ground Transportation Industry"
        lead="Every segment of ground transportation has its own rhythm. Our support is shaped around the way your part of the industry operates."
        image={indAirport.url}
        imageAlt="Black sedan and SUV lined up at an airport arrivals curb"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Who we support" title="Transportation Businesses We Work With" />
          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
