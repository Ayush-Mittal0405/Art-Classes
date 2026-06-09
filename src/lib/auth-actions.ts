"use server";

import { redirect } from "next/navigation";
import { createClient, hasSupabaseEnv } from "./supabase/server";

export async function loginAdmin(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/admin");
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/admin/login?error=Invalid%20login");
  }

  redirect("/admin");
}

export async function logoutAdmin() {
  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
