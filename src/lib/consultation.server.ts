import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { ConsultationData } from "./consultation.schema";

export async function saveConsultation(data: ConsultationData): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("consultation_requests").insert({
    id,
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone || null,
    service_interest: data.serviceInterest || null,
    message: data.message,
  });
  if (error) {
    console.error("consultation insert failed", error.message);
    return { ok: false };
  }
  if (data.website) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New consultation request from the GoSync Global website",
      text: [
        `Name: ${data.name}`,
        `Company: ${data.company}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "-"}`,
        `Interested in: ${data.serviceInterest || "-"}`,
        "",
        data.message,
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `consultation-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
