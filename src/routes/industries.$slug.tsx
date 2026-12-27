import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { CtaBand, PageHero, RouteError, RouteNotFound, SectionHeading } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { getIndustry, industries } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const industry = getIndustry(params.slug);
    if (!industry) throw notFound();
    return { title: industry.title, summary: industry.summary };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.title} | GoSync Global`, loaderData.summary)
      : [...seo("Industry | GoSync Global", "Industries GoSync Global serves."), { name: "robots", content: "noindex" }],
  }),
  component: IndustryDetail,
  notFoundComponent: () => <RouteNotFound label="View all industries" to="/industries" />,
  errorComponent: RouteError,
});

function IndustryDetail() {
  const { slug } = Route.useParams();
  const industry = getIndustry(slug);
  if (!industry) return <RouteNotFound label="View all industries" to="/industries" />;
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title={industry.title}
        lead={industry.summary}
        image={industry.image}
        imageAlt={industry.imageAlt}
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
        <Button asChild variant="onNavy" size="xl">
          <Link to="/industries">All industries</Link>
        </Button>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Overview" title="Support Shaped Around Your Operation" lead={industry.intro} />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="reveal bg-mist p-8 sm:p-10">
              <h2 className="text-2xl font-extrabold">What your operation demands</h2>
              <ul className="mt-6 space-y-4">
                {industry.demands.map((d) => (
                  <li key={d} className="flex items-start gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 bg-brand" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal bg-navy p-8 sm:p-10">
              <h2 className="text-2xl font-extrabold text-navy-foreground">How GoSync Global helps</h2>
              <ul className="mt-6 space-y-4 text-navy-muted">
                {industry.support.map((s) => (
                  <li key={s} className="flex items-start gap-3 leading-relaxed">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand-light" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="shell">
          <h2 className="reveal text-2xl font-extrabold sm:text-3xl">Other industries we serve</h2>
          <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {others.map((i) => (
              <li key={i.slug} className="bg-card">
                <Link
                  to="/industries/$slug"
                  params={{ slug: i.slug }}
                  className="group flex h-full items-center justify-between gap-4 p-6 font-display font-bold text-navy transition-colors hover:bg-sky"
                >
                  {i.title}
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
