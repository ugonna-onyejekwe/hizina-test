import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Name is too long"),

  email: z.string().trim().email("Enter a valid email address"),

  title: z
    .string()
    .trim()
    .min(3, "Enter a subject")
    .max(150, "Subject is too long"),

  country: z
    .string()
    .trim()
    .min(2, "Enter your country")
    .max(100, "Country name is too long"),

  username: z.string().trim().max(100, "Username is too long"),

  message: z
    .string()
    .trim()
    .min(20, "Tell us a bit more so we can help (20 characters minimum)")
    .max(2000, "Keep your message under 2000 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;
