"use server";

import { revalidatePath } from "next/cache";
import { buildWhatsAppUrl, renderTemplate } from "./whatsapp";
import { artClasses, batches, settings as fallbackSettings, workshops } from "./demo-data";
import { getSettings } from "./data";
import { sendConfirmationEmail } from "./email";
import {
  demoRequestSchema,
  emptyActionState,
  inquirySchema,
  workshopRegistrationSchema,
  type ActionState,
} from "./schemas";
import { createAdminClient, createClient, hasSupabaseEnv } from "./supabase/server";

export async function submitDemoRequest(
  _previousState: ActionState = emptyActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = demoRequestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
  }

  const selectedClass = artClasses.find((item) => item.id === parsed.data.artClassId);
  const selectedBatch = batches.find((item) => item.id === parsed.data.batchId);
  const appSettings = await getSettings();
  const classTitle = selectedClass?.title ?? "Art Class";
  const batchTitle = selectedBatch?.title ?? "Preferred Batch";

  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    await supabase.from("demo_requests").insert({
      art_class_id: parsed.data.artClassId,
      batch_id: parsed.data.batchId,
      student_name: parsed.data.studentName,
      guardian_name: parsed.data.guardianName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      student_age: parsed.data.studentAge,
      message: parsed.data.message,
      status: "new",
    });
    await supabase.from("activity_logs").insert({
      action: "demo_request_created",
      entity_type: "demo_request",
      message: `${parsed.data.guardianName} requested a demo for ${classTitle}`,
    });
  }

  await sendConfirmationEmail({
    to: parsed.data.email,
    subject: `Demo class request received for ${classTitle}`,
    body: `Hi ${parsed.data.guardianName}, we received your demo request for ${classTitle}. Please continue on WhatsApp for quick confirmation.`,
  });

  const message = renderTemplate(
    appSettings.demo_message_template ?? fallbackSettings.demo_message_template,
    {
      classTitle,
      batchTitle,
      name: parsed.data.guardianName,
    },
  );

  revalidatePath("/admin/demo-requests");
  return {
    ok: true,
    message: "Demo request saved. Continue on WhatsApp to confirm your slot.",
    whatsappUrl: buildWhatsAppUrl(appSettings, message),
  };
}

export async function submitWorkshopRegistration(
  _previousState: ActionState = emptyActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = workshopRegistrationSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
  }

  const paymentFile = formData.get("paymentScreenshot");
  if (!(paymentFile instanceof File) || paymentFile.size === 0) {
    return { ok: false, message: "Upload the payment screenshot before submitting." };
  }

  const selectedWorkshop = workshops.find((item) => item.id === parsed.data.workshopId);
  const appSettings = await getSettings();
  let paymentScreenshotUrl: string | null = null;

  if (hasSupabaseEnv()) {
    const admin = createAdminClient();
    const supabase = await createClient();
    const fileExt = paymentFile.name.split(".").pop() || "png";
    const filePath = `${Date.now()}-${crypto.randomUUID()}.${fileExt}`;

    if (admin) {
      const { error: uploadError } = await admin.storage
        .from("payment-proofs")
        .upload(filePath, paymentFile, {
          contentType: paymentFile.type || "image/png",
          upsert: false,
        });
      if (uploadError) {
        return { ok: false, message: uploadError.message };
      }

      const { data } = admin.storage.from("payment-proofs").getPublicUrl(filePath);
      paymentScreenshotUrl = data.publicUrl;
    }

    await supabase.from("workshop_registrations").insert({
      workshop_id: parsed.data.workshopId,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      participant_age: parsed.data.participantAge,
      notes: parsed.data.notes,
      payment_screenshot_url: paymentScreenshotUrl,
      payment_status: "pending",
      registration_status: "new",
    });
    await supabase.from("activity_logs").insert({
      action: "workshop_registration_created",
      entity_type: "workshop_registration",
      message: `${parsed.data.name} registered for ${selectedWorkshop?.title ?? "Workshop"}`,
    });
  }

  await sendConfirmationEmail({
    to: parsed.data.email,
    subject: `Workshop registration received`,
    body: `Hi ${parsed.data.name}, we received your workshop registration and payment screenshot. Our team will verify it shortly.`,
  });

  const workshopTitle = selectedWorkshop?.title ?? "Workshop";
  const message = renderTemplate(
    appSettings.workshop_message_template ?? fallbackSettings.workshop_message_template,
    {
      workshopTitle,
      name: parsed.data.name,
    },
  );

  revalidatePath("/admin/workshop-registrations");
  return {
    ok: true,
    message: "Registration saved. Continue on WhatsApp for quick confirmation.",
    whatsappUrl: buildWhatsAppUrl(appSettings, message),
  };
}

export async function submitInquiry(
  _previousState: ActionState = emptyActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
  }

  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    await supabase.from("inquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
      status: "new",
    });
  }

  revalidatePath("/admin/inquiries");
  return { ok: true, message: "Inquiry sent. The institute team will contact you soon." };
}
