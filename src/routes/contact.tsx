import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

import { Eyebrow } from "@/components/site/Blocks";
import { ConsultationForm } from "@/components/site/ConsultationForm";
import { company } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo(
      "Contact Us | GoSync Global",
      "Request a free consultation with GoSync Global to discuss reservation, dispatch and customer support for your transportation business.",
    ),
  }),
  component: Contact,
});

const topics = [
  "How your reservations and dispatch run today",
  "The coverage and support you need",
  "The systems your team already uses",
  "The engagement model that fits your business",
];

function Contact() {
  return (
    <section className="bg-mist">
      <div className="shell grid gap-14 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <div>
          <Eyebrow>Contact us</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold sm:text-5xl">
            Let's Talk About Your Operation
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Schedule a free consultation to discuss how GoSync Global can help streamline your
            operations, improve customer communication and support your business growth.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a href={`mailto:${company.email}`} className="group flex items-center gap-4">
                <span className="flex size-12 items-center justify-center bg-navy text-navy-foreground">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Email</span>
                  <span className="font-display text-lg font-bold text-navy group-hover:text-brand-strong">
                    {company.email}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="group flex items-center gap-4">
                <span className="flex size-12 items-center justify-center bg-navy text-navy-foreground">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Phone</span>
                  <span className="font-display text-lg font-bold text-navy group-hover:text-brand-strong">
                    {company.phone}
                  </span>
                </span>
              </a>
            </li>
          </ul>

          <div className="mt-12 border-t border-border pt-8">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-brand-strong uppercase">
              In your consultation we will cover
            </p>
            <ul className="mt-5 space-y-3">
              {topics.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 bg-brand" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ConsultationForm />
      </div>
    </section>
  );
}
