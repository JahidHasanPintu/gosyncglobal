import { z } from "zod";

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  company: z.string().trim().min(2, "Please enter your company name.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(40).default(""),
  serviceInterest: z.string().trim().max(120).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your operation.")
    .max(4000, "Please keep your message under 4,000 characters."),
  // Hidden field a person leaves empty.
  website: z.string().max(200).default(""),
});

export type ConsultationInput = z.input<typeof consultationSchema>;
export type ConsultationData = z.output<typeof consultationSchema>;
