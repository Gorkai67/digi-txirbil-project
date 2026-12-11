import { ProtectedNav } from "@/components/protected-nav";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!hasEnvVars) {
    redirect("/auth/login");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="flex flex-col bg-background">
      <SiteHeader />
      <ProtectedNav />
      <div className="mx-auto w-full max-w-6xl flex-1 p-5 sm:px-8">
        {children}
      </div>
    </div>
  );
}
