import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email"),
  inquiryType: z.enum([
    "employment",
    "freelance",
    "consulting",
    "partnership",
    "other",
  ]),
  subject: z.string().trim().min(3, "Subject is required").max(160),
  message: z.string().trim().min(20, "Message should be at least 20 characters").max(5000),
  website: z.string().max(0).optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
