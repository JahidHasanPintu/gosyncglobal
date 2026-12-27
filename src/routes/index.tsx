import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import chauffeur from "@/assets/chauffeur.jpg.asset.json";
import dispatchCenter from "@/assets/dispatch-center.jpg.asset.json";
import heroAirport from "@/assets/hero-airport.jpg.asset.json";
import {
  CtaBand,
  Eyebrow,
  FlowDiagram,
  IndustryCard,
  SectionHeading,
  ServiceCard,
} from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { benefits, engagementModels, industries, services, steps, technology } from "@/content/site";
import { seo } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "GoSync Global | Reservation, Dispatch & Support for Ground Transportation",
      "GoSync Global provides professional reservation, dispatch and customer support solutions for transportation companies, as a white-label extension of your operation.",
    ),
  }),
  component: Index,
});

const heroPoints = ["Reservations", "Dispatch", "Chauffeur support", "Passenger care"];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <img
          src={heroAirport.url}
          alt="Black executive SUV outside a modern international airport terminal at dusk"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep from-10% via-navy-deep/75 via-55% to-navy-deep/10"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy-deep/80 to-transparent"
          aria-hidden
        />
        <div className="shell flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-20 lg:min-h-[46rem]">
          <div className="max-w-3xl">
            <Eyebrow tone="dark">Transportation operations partner</Eyebrow>
            <h1 className="mt-7 text-[2.6rem] leading-[1.04] font-extrabold text-navy-foreground sm:text-6xl lg:text-7xl">
              Every Reservation. Every Ride.{" "}
              <span className="text-brand-light">Perfectly in Sync.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-muted sm:text-xl">
              GoSync Global provides professional reservation, dispatch and customer support
              solutions for transportation companies. From managing bookings to coordinating
              chauffeurs and assisting passengers, our dedicated teams help keep your business
              moving.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="brand" size="xl" className="h-14 px-8 text-base">
                <Link to="/contact">
                  Request a Free Consultation <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="onNavy" size="xl" className="h-14 px-8 text-base">
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
          <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-navy-line pt-6 text-sm font-medium tracking-wide text-navy-muted">
            {heroPoints.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span className="size-1.5 bg-brand-light" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="More Than a Call Center. Your Transportation Operations Partner."
            />
            <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p className="font-display text-xl font-semibold text-navy">
                Exceptional transportation experiences begin long before a passenger enters a
                vehicle.
              </p>
              <p>
                Behind every successful ride is a team managing reservations, coordinating
                chauffeurs, monitoring schedules and communicating with passengers.
              </p>
              <p>
                GoSync Global works as an extension of your business, providing reliable and
                professional operational support that helps you deliver seamless transportation
                experiences.
              </p>
            </div>
            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-2 font-semibold text-brand-strong"
            >
              About GoSync Global
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="reveal relative">
            <div className="absolute -top-5 -left-5 hidden h-32 w-32 border-t-2 border-l-2 border-brand lg:block" aria-hidden />
            <img
              src={chauffeur.url}
              alt="Chauffeur in a tailored suit holding open the door of a black sedan"
              width={1152}
              height={1440}
              loading="lazy"
              decoding="async"
              className="aspect-4/5 w-full object-cover shadow-elevated"
            />
          </div>
        </div>
      </section>

      {/* Core services */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="Core services"
            title="Comprehensive Support for Every Stage of the Journey"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <Link
              to="/contact"
              className="group reveal flex flex-col justify-between bg-navy p-7 text-navy-foreground transition-colors hover:bg-navy-soft sm:col-span-2 lg:col-span-2"
            >
              <div>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-brand-light uppercase">
                  Not sure where to start?
                </p>
                <p className="mt-4 max-w-xl font-display text-2xl leading-snug font-bold sm:text-3xl">
                  Tell us how your operation runs today and we will outline the support that fits.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-light">
                Request a Consultation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 lg:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Industries we serve"
              title="Designed for the Ground Transportation Industry"
            />
            <Link
              to="/industries"
              className="group inline-flex shrink-0 items-center gap-2 font-semibold text-brand-strong"
            >
              View all industries
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
          </div>
        </div>
      </section>

      {/* White-label */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              tone="dark"
              eyebrow="White-label operations"
              title="Your Brand. Your Customers. Our Dedicated Support."
            />
            <div className="reveal space-y-5 text-lg leading-relaxed text-navy-muted">
              <p>
                Our support professionals work as an extension of your business, following your
                operational procedures, service standards and brand guidelines.
              </p>
              <p>
                We can handle customer communication using your company identity and work within
                your existing reservation and dispatch systems.
              </p>
              <p>
                You maintain control of your business and customer relationships while we help
                manage the daily operational workload.
              </p>
            </div>
          </div>
          <div className="mt-16 border border-navy-line bg-navy-deep/60 p-8 sm:p-12">
            <FlowDiagram />
          </div>
        </div>
      </section>

      {/* Why GoSync */}
      <section className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="Why GoSync Global"
            title="A Better Way to Manage Transportation Operations"
          />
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

      {/* How it works */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="How it works"
              title="From First Conversation to Daily Operations in Five Steps"
            />
            <Link
              to="/how-it-works"
              className="group inline-flex shrink-0 items-center gap-2 font-semibold text-brand-strong"
            >
              See the full process
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center bg-navy font-display text-lg font-extrabold text-navy-foreground">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-brand/40" aria-hidden />
                </div>
                <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology */}
      <section className="py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative order-last lg:order-first">
            <img
              src={dispatchCenter.url}
              alt="Dispatch control room with operators monitoring city route maps"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-3/2 w-full object-cover shadow-elevated"
            />
            <div className="absolute -right-5 -bottom-5 hidden h-32 w-32 border-r-2 border-b-2 border-brand lg:block" aria-hidden />
          </div>
          <div>
            <SectionHeading
              eyebrow="Technology"
              title="Your Systems. Your Processes. Our People."
              lead="There is no need to change the tools your business already depends on. GoSync Global trains its teams to operate within your existing technology environment, including:"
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

      {/* Engagement models */}
      <section className="bg-sky py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="Engagement models"
            title="Flexible Ways to Work Together"
            lead="Choose the operating model that matches how your business runs, and adjust it as your needs change."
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
