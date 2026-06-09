import "server-only";

import {
  artClasses,
  batches,
  demoRequests,
  gallery,
  inquiries,
  settings,
  testimonials,
  workshopRegistrations,
  workshops,
} from "./demo-data";
import { createClient, hasSupabaseEnv } from "./supabase/server";

async function listFromSupabase<T>(table: string, fallback: T[], query = "*") {
  if (!hasSupabaseEnv()) return fallback;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from(table)
    .select(query)
    .neq("status", "archived")
    .order("created_at", { ascending: false });

  if (error || !data) return fallback;
  return data as T[];
}

export async function getSettings() {
  if (!hasSupabaseEnv()) return settings;

  const supabase = await createClient();
  const { data } = await supabase.from("settings").select("*").eq("id", 1).single();
  return data ?? settings;
}

export async function getArtClasses() {
  return listFromSupabase("art_classes", artClasses);
}

export async function getWorkshops() {
  return listFromSupabase("workshops", workshops);
}

export async function getBatches() {
  return listFromSupabase("batches", batches);
}

export async function getGallery() {
  return listFromSupabase("gallery", gallery);
}

export async function getTestimonials() {
  return listFromSupabase("testimonials", testimonials);
}

export async function getInquiries() {
  return listFromSupabase("inquiries", inquiries);
}

export async function getDemoRequests() {
  return listFromSupabase("demo_requests", demoRequests);
}

export async function getWorkshopRegistrations() {
  return listFromSupabase("workshop_registrations", workshopRegistrations);
}
