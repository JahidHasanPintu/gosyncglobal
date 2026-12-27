import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Car, CircleCheckBig, Radar, UserRound, UsersRound } from "lucide-react";
import type { ReactNode } from "react";

import nightCity from "@/assets/night-city.jpg.asset.json";
import { Button } from "@/components/ui/button";
import type { Industry, Service } from "@/content/site";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-xs font-bold tracking-[0.2em] uppercase",
        tone === "dark" ? "text-brand-light" : "text-brand-strong",
      )}
    >
      <span className="h-px w-8 bg-current" aria-hidden />
      {children}
    </p>
  );
}

type HeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, tone = "light", className }: HeadingProps) {
  return (
    <div className={cn("reveal max-w-3xl", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-5 text-3xl leading-[1.12] font-extrabold sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" && "text-navy-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            tone === "dark" ? "text-navy-muted" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lead, image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover lg:w-[58%]"
      />
      <div
        className="absolute inset-0 -z-10 bg-navy/85 lg:bg-linear-to-r lg:from-navy lg:from-45% lg:via-navy/80 lg:to-navy/10"
        aria-hidden
      />
      <div className="shell py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold text-navy-foreground sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-navy-muted">{lead}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to Take Your Transportation Operations to the Next Level?",
  text = "Let's discuss how GoSync Global can help streamline your operations, improve customer communication and support your business growth.",
  cta = "Schedule a Free Consultation",
}: {
  title?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <img
        src={nightCity.url}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
      />
      <div className="shell py-20 lg:py-28">
        <div className="reveal grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow tone="dark">Start the conversation</Eyebrow>
            <h2 className="mt-5 max-w-3xl text-3xl leading-[1.12] font-extrabold text-navy-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-muted">{text}</p>
          </div>
          <div className="lg:justify-self-end">
            <Button asChild variant="brand" size="xl" className="h-14 px-8 text-base">
              <Link to="/contact">
                {cta} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className="group reveal relative flex flex-col border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-elevated focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
        aria-hidden
      />
      <span className="flex size-12 items-center justify-center bg-sky text-brand-strong">
        <service.icon className="size-6" strokeWidth={1.6} />
      </span>
      <h3 className="mt-6 text-xl leading-snug font-bold">{service.title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
        {service.summary}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-strong">
        Learn more
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link
      to="/industries/$slug"
      params={{ slug: industry.slug }}
      className="group reveal block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-navy">
        <img
          src={industry.image}
          alt={industry.imageAlt}
          loading="lazy"
          decoding="async"
          width={1472}
          height={1104}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
          aria-hidden
        />
      </div>
      <h3 className="mt-5 text-lg leading-snug font-bold group-hover:text-brand-strong">
        {industry.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{industry.summary}</p>
    </Link>
  );
}

const flow = [
  { label: "Customer", icon: UserRound },
  { label: "GoSync Support Team", icon: UsersRound },
  { label: "Reservation & Dispatch", icon: Radar },
  { label: "Chauffeur", icon: Car },
  { label: "Completed Trip", icon: CircleCheckBig },
];

/** Customer → GoSync Support Team → Reservation & Dispatch → Chauffeur → Completed Trip */
export function FlowDiagram() {
  return (
    <ol
      aria-label="How a trip moves through your white-label support"
      className="reveal relative grid gap-0 lg:grid-cols-5"
    >
      {flow.map((node, i) => (
        <li
          key={node.label}
          className="relative flex items-center gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-0 lg:pb-0 lg:text-center"
        >
          {i < flow.length - 1 ? (
            <>
              <span
                className="absolute top-14 bottom-0 left-7 w-px bg-navy-line lg:hidden"
                aria-hidden
              />
              <span
                className="absolute top-7 left-[calc(50%+2.25rem)] hidden h-px w-[calc(100%-4.5rem)] bg-linear-to-r from-brand-light/70 to-brand-light/20 lg:block"
                aria-hidden
              />
              <ArrowRight
                className="absolute top-7 right-0 hidden size-4 translate-x-1/2 -translate-y-1/2 text-brand-light lg:block"
                aria-hidden
              />
            </>
          ) : null}
          <span
            className={cn(
              "relative z-10 flex size-14 shrink-0 items-center justify-center border",
              i === 1
                ? "border-brand bg-brand text-navy-foreground"
                : "border-navy-line bg-navy-soft text-brand-light",
            )}
          >
            <node.icon className="size-6" strokeWidth={1.6} />
          </span>
          <div className="lg:mt-5 lg:px-3">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-brand-light uppercase">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 font-display text-base font-bold text-navy-foreground">{node.label}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function RouteNotFound({ label, to }: { label: string; to: "/services" | "/industries" }) {
  return (
    <div className="shell py-32 text-center">
      <h1 className="text-3xl font-extrabold">We couldn't find that page</h1>
      <p className="mt-3 text-muted-foreground">It may have been moved or renamed.</p>
      <Button asChild variant="brand" size="xl" className="mt-8">
        <Link to={to}>{label}</Link>
      </Button>
    </div>
  );
}

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="shell py-32 text-center">
      <h1 className="text-3xl font-extrabold">This page didn't load</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Button
        variant="brand"
        size="xl"
        className="mt-8"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}
