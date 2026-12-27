import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheckBig, Loader2 } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/content/site";
import { submitConsultation } from "@/lib/consultation.functions";
import { consultationSchema } from "@/lib/consultation.schema";

type Errors = Partial<Record<"name" | "company" | "email" | "message", string>>;

const empty = { name: "", company: "", email: "", phone: "", serviceInterest: "", message: "", website: "" };

export function ConsultationForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(false);

  const submit = useServerFn(submitConsultation);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        setValues(empty);
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  const set = (key: keyof typeof empty) => (value: string) =>
    setValues((v) => ({ ...v, [key]: value }));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = consultationSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "company" || key === "email" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: values });
  }

  if (done) {
    return (
      <div role="status" className="border border-border bg-card p-8 sm:p-10">
        <CircleCheckBig className="size-10 text-brand-strong" strokeWidth={1.6} />
        <h2 className="mt-6 text-2xl font-extrabold">Thank you. Your request has been received.</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          A member of the GoSync Global team will be in touch to arrange your consultation.
        </p>
        <Button variant="outline" size="lg" className="mt-8" onClick={() => setDone(false)}>
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-border bg-card p-6 sm:p-10">
      <h2 className="text-2xl font-extrabold">Request a consultation</h2>
      <p className="mt-2 text-muted-foreground">
        Tell us about your operation and the support you are looking for.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Full name" id="name" error={errors.name}>
          <Input
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="h-11"
          />
        </Field>
        <Field label="Company" id="company" error={errors.company}>
          <Input
            id="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company")(e.target.value)}
            aria-invalid={Boolean(errors.company)}
            className="h-11"
          />
        </Field>
        <Field label="Work email" id="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="h-11"
          />
        </Field>
        <Field label="Phone (optional)" id="phone">
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            className="h-11"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Service of interest (optional)" id="service">
            <Select value={values.serviceInterest} onValueChange={set("serviceInterest")}>
              <SelectTrigger id="service" className="h-11">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((s) => (
                  <SelectItem key={s.slug} value={s.title}>
                    {s.title}
                  </SelectItem>
                ))}
                <SelectItem value="Not sure yet">Not sure yet</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="How can we help?" id="message" error={errors.message}>
            <Textarea
              id="message"
              rows={6}
              value={values.message}
              onChange={(e) => set("message")(e.target.value)}
              aria-invalid={Boolean(errors.message)}
            />
          </Field>
        </div>
      </div>

      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website")(e.target.value)}
        />
      </div>

      {failed ? (
        <p role="alert" className="mt-6 text-sm font-medium text-destructive">
          We couldn't send your request. Please try again, or email us directly.
        </p>
      ) : null}

      <Button type="submit" variant="brand" size="xl" className="mt-8 w-full sm:w-auto" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <>
            <Loader2 className="animate-spin" /> Sending
          </>
        ) : (
          "Request a Consultation"
        )}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
