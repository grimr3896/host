"use server";

import { z } from "zod";
import { reservationSchema } from "@/lib/schemas";
import { redirect } from 'next/navigation';

export async function makeReservation(values: z.infer<typeof reservationSchema>) {
  const parsed = reservationSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // Here you would typically interact with a database and a payment gateway.
  // For example, using Prisma to create a reservation record:
  // await prisma.reservation.create({ data: parsed.data });

  // And an email service like Resend:
  // await resend.emails.send({ ... });

  console.log("Reservation data:", parsed.data);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real application, you might redirect to a success page
  // with the reservation details in the URL or stored in cookies.
  // For now, we just return a success message. A redirect is better.
  // We won't redirect here to allow the toast to show on the form page.
  
  return { success: true };
}
