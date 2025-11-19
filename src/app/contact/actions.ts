"use server";

import { z } from "zod";
import { contactSchema } from "@/lib/schemas";

export async function sendContactMessage(values: z.infer<typeof contactSchema>) {
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // Here you would integrate with an email service like Resend or Nodemailer.
  // For example:
  // await resend.emails.send({
  //   from: 'onboarding@resend.dev',
  //   to: 'contact@elegancestay.com',
  //   subject: `Message from ${parsed.data.name}`,
  //   text: `From: ${parsed.data.email}\n\n${parsed.data.message}`,
  // });

  console.log("Contact message data:", parsed.data);
  
  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return { success: true };
}
