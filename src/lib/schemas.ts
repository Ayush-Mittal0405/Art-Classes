import { z } from "zod";

const phone = z.string().min(8, "Enter a valid phone number").max(20);

export const demoRequestSchema = z.object({
  artClassId: z.string().min(1, "Choose an art class"),
  batchId: z.string().min(1, "Choose a batch"),
  studentName: z.string().min(2, "Student name is required"),
  guardianName: z.string().min(2, "Guardian name is required"),
  phone,
  email: z.string().email("Enter a valid email"),
  studentAge: z.coerce.number().min(3).max(99),
  message: z.string().max(500).optional(),
});

export const workshopRegistrationSchema = z.object({
  workshopId: z.string().min(1, "Choose a workshop"),
  name: z.string().min(2, "Name is required"),
  phone,
  email: z.string().email("Enter a valid email"),
  participantAge: z.coerce.number().min(6).max(99),
  notes: z.string().max(500).optional(),
});

export const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone,
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Please add a short message").max(1000),
});

export type ActionState = {
  ok: boolean;
  message: string;
  whatsappUrl?: string;
};

export const emptyActionState: ActionState = {
  ok: false,
  message: "",
};
