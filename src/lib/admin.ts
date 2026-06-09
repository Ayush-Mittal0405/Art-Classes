import "server-only";

import { redirect } from "next/navigation";
import { createClient, hasSupabaseEnv } from "./supabase/server";

export async function requireAdmin() {
  if (!hasSupabaseEnv()) {
    return {
      id: "demo-admin",
      email: "demo@artistry.local",
      demoMode: true,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    redirect("/admin/login");
  }

  const { data } = await supabase
    .from("admin_users")
    .select("id,email,role,is_active")
    .eq("email", user.email)
    .eq("is_active", true)
    .maybeSingle();

  if (!data) {
    redirect("/admin/login?error=Not%20allowlisted");
  }

  return {
    id: data.id,
    email: data.email,
    role: data.role,
    demoMode: false,
  };
}
