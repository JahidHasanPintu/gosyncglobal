import { createServerFn } from "@tanstack/react-start";

import { consultationSchema } from "./consultation.schema";
import { saveConsultation } from "./consultation.server";

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((d) => consultationSchema.parse(d))
  .handler(async ({ data }) => saveConsultation(data));
