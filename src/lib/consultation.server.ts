import nodemailer from "nodemailer";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { ConsultationData } from "./consultation.schema";

const RECIPIENTS = ["hello@gosyncglobal.com", "shop.pfu2@gmail.com"];
const FROM_NAME = "Gosyncglobal contact form";

function getTransport() {
  const host = process.env["SMTP_HOST"];
  const port = Number(process.env["SMTP_PORT"] || "587");
  const user = process.env["SMTP_USER"];
  const pass = process.env["SMTP_PASS"];
  const from = process.env["SMTP_FROM"] || user;

  if (!host || !user || !pass || !from) {
    throw new Error("Missing SMTP configuration");
  }

  return {
    from: `"${FROM_NAME}" <${from}>`,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

export async function saveConsultation(data: ConsultationData): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();

  try {
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      id,
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      service_interest: data.serviceInterest || null,
      message: data.message,
    });
    if (error) console.error("consultation insert failed", error.message);
  } catch (err) {
    console.error("consultation insert failed", err);
  }

  if (data.website) return { ok: true }; // a bot: stored, not emailed

  try {
    const { transporter, from } = getTransport();
    const text = [
      `Name: ${data.name}`,
      `Company: ${data.company}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "-"}`,
      `Interested in: ${data.serviceInterest || "-"}`,
      "",
      data.message,
    ].join("\n");

    await transporter.sendMail({
      from,
      to: RECIPIENTS.join(", "),
      replyTo: data.email,
      subject: `New consultation request from ${data.name} - ${data.company}`,
      text,
    });
    return { ok: true };
  } catch (err) {
    console.error("consultation email failed", err);
    return { ok: false };
  }
}
