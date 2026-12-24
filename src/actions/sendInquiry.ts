"use server";

import { Resend } from "resend";
import type { ContactFormData } from "@/types/contact";

export async function sendInquiry(
  data: ContactFormData & { website?: string }
): Promise<{ ok: true } | { ok: false; error: string }> {
  // Spam trap: real visitors never see this hidden field, bots fill it in
  if (data.website) return { ok: true };

  // Check the data again on the server (never trust the browser)
  const emailLooksValid = /^\S+@\S+\.\S+$/.test(data.email ?? "");
  if (
    !data.firstName?.trim() ||
    !data.lastName?.trim() ||
    !data.message?.trim() ||
    !data.shootDate ||
    !emailLooksValid
  ) {
    return { ok: false, error: "Please fill in the required fields." };
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !to || !from) {
    console.error("Contact form: missing email settings (check the env variables)");
    return {
      ok: false,
      error: "The form isn't set up yet. Please email me directly.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const partner = [data.partnerFirstName, data.partnerLastName]
    .filter(Boolean)
    .join(" ");

  const text = [
    `Name: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    partner ? `Partner: ${partner}` : null,
    `What they need: ${data.jobType || "Not specified"}`,
    `Wedding or event date: ${data.shootDate}`,
    `Heard about you via: ${data.referralSource || "Not specified"}`,
    "",
    "Message:",
    data.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email, // pressing Reply in your inbox answers the visitor
    subject: `New inquiry from ${data.firstName} ${data.lastName}`,
    text,
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      ok: false,
      error: "Something went wrong. Please try again in a moment.",
    };
  }

  return { ok: true };
}