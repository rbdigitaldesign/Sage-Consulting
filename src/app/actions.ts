
"use server";

import { z } from "zod";
import { Resend } from 'resend';
import { personalizeConfirmationMessage } from "@/ai/flows/personalize-confirmation-message";

const formSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string(),
  audienceSegment: z.enum(['Corporate', 'NFP', 'Startup', 'Other']),
  services: z.array(z.string()),
  token: z.string(),
});

async function verifyRecaptcha(token: string) {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
        console.error("Missing reCAPTCHA secret key");
        return { success: false, error: "Server configuration error." };
    }

    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

    try {
        const response = await fetch(verificationUrl, { method: "POST" });
        const data = await response.json();
        if (!data.success || data.score < 0.5) {
            return { success: false, error: "reCAPTCHA verification failed." };
        }
        return { success: true };
    } catch (error) {
        console.error("reCAPTCHA verification request failed:", error);
        return { success: false, error: "Could not verify reCAPTCHA." };
    }
}

export async function submitContactForm(data: z.infer<typeof formSchema>) {
  try {
    const validatedData = formSchema.parse(data);

    if (process.env.NODE_ENV === 'production') {
      const recaptchaResult = await verifyRecaptcha(validatedData.token);
      if (!recaptchaResult.success) {
        return { success: false, error: "reCAPTCHA verification failed. Please try again." };
      }
    }

    if (!process.env.RESEND_API_KEY || !process.env.NEXT_PUBLIC_RESEND_EMAIL_TO) {
        console.error("Missing Resend environment variables");
        return { success: false, error: "Server configuration error. Could not send email." };
    }

    const { firstName, lastName, email, phone, company, audienceSegment, services, message } = validatedData;
    const fullName = [firstName, lastName].filter(Boolean).join(' ');

    const servicesHtml = services.length > 0
      ? `<h2>Selected Services</h2><ul>${services.map(s => `<li>${s}</li>`).join('')}</ul>`
      : '';

    const messageHtml = message
      ? `<h2>Message</h2><p>${message.replace(/\n/g, '<br>')}</p>`
      : '';

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: 'Sage Consultancy <enquiries@sageconsultancy.au>',
        to: process.env.NEXT_PUBLIC_RESEND_EMAIL_TO!,
        subject: `New Sage Contact Submission - ${firstName} - ${audienceSegment}`,
        html: `
          <h1>New Contact Form Submission</h1>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Company:</strong> ${company || 'N/A'}</p>
          <p><strong>Audience:</strong> ${audienceSegment}</p>
          <hr />
          ${servicesHtml}
          ${messageHtml}
        `,
      });
    } catch (error) {
      console.error("Resend error:", error);
      return { success: false, error: "There was an error sending your enquiry. Please try again or contact us directly." };
    }

    try {
      const { personalizedMessage } = await personalizeConfirmationMessage({
        audienceSegment: validatedData.audienceSegment,
        messageContent: validatedData.message || 'Enquiry about selected services.',
      });
      return { success: true, message: personalizedMessage };
    } catch {
      return { success: true, message: "Thanks for reaching out — we'll be in touch soon." };
    }

  } catch (error) {
    console.error("Form submission error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Invalid form data. Please check your entries." };
    }
    return { success: false, error: "An unexpected error occurred. Please try again later." };
  }
}
