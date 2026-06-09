import Link from "next/link";
import { Palette } from "lucide-react";
import { loginAdmin } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-secondary/50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-2 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
            <Palette data-icon="inline-start" />
          </div>
          <CardTitle>Admin login</CardTitle>
          <CardDescription>Use an allowlisted Supabase Auth account to manage content.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={loginAdmin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            {params.error ? <p className="text-sm text-destructive">{params.error}</p> : null}
            <Button type="submit">Login</Button>
            <Button asChild variant="ghost">
              <Link href="/">Back to website</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
