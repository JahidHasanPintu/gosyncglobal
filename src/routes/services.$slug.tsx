import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { CtaBand, PageHero, RouteError, RouteNotFound, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { title: service.title, summary: service.summary };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.title} | GoSync Global`, loaderData.summary)
      : [...seo("Service | GoSync Global", "GoSync Global services."), { name: "robots", content: "noindex" }],
  }),
  component: ServiceDetail,
  notFoundComponent: () => <RouteNotFound label="View all services" to="/services" />,
  errorComponent: RouteError,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = getService(slug);
  if (!service) return <RouteNotFound label="View all services" to="/services" />;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={service.title}
        lead={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
        <Button asChild variant="onNavy" size="xl">
          <Link to="/services">All services</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Overview" title="How We Support Your Operation" />
            <p className="reveal mt-8 text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
            <div className="reveal mt-10 border-l-2 border-brand bg-sky p-7">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-brand-strong uppercase">
                What this means for you
              </p>
              <ul className="mt-5 space-y-3">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 font-medium text-navy">
                    <ArrowRight className="mt-1 size-4 shrink-0 text-brand-strong" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="reveal border border-border p-8 sm:p-10">
            <service.icon className="size-10 text-brand-strong" strokeWidth={1.4} />
            <h2 className="mt-6 text-2xl font-extrabold">What's included</h2>
            <ul className="mt-6 divide-y divide-border">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 py-4 leading-relaxed">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-strong" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="shell">
          <h2 className="reveal text-2xl font-extrabold sm:text-3xl">Related services</h2>
          <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug} className="bg-card">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full items-center justify-between gap-4 p-6 font-display font-bold text-navy transition-colors hover:bg-sky"
                >
                  <span className="flex items-center gap-3">
                    <s.icon className="size-5 shrink-0 text-brand-strong" strokeWidth={1.6} />
                    {s.title}
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-brand-strong transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
