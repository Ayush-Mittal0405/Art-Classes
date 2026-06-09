import { Resend } from "resend";

type ConfirmationEmail = {
  to: string;
  subject: string;
  body: string;
};

export async function sendConfirmationEmail(input: ConfirmationEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return { skipped: true };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from,
    to: input.to,
    subject: input.subject,
    text: input.body,
  });

  return { skipped: false };
}
