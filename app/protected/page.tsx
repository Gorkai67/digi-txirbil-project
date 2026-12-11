
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";
import { InfoIcon, Factory } from "lucide-react";

export default async function ProtectedPage() {
  if (!hasEnvVars) {
    redirect("/auth/login");
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <main className="w-full bg-background p-4 sm:p-6 md:p-12">
      <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">

        <div className="industrial-gradient rounded-2xl p-5 text-white sm:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Factory size={32} />
            <span className="font-semibold">
              TXIRBIL Planta 4.0
            </span>
          </div>

          <h1 className="text-3xl font-bold mb-3">Panel de control</h1>

          <p className="text-white/80">
            Bienvenido al sistema de gestión industrial.
          </p>
        </div>

        <div className="bg-accent/20 border border-accent rounded-xl p-5 flex gap-3 items-center">
          <InfoIcon size={20} />
          <p className="text-sm">
            Zona privada: solo pueden acceder usuarios
            que hayan iniciado sesión.
          </p>
        </div>

        <div className="industrial-card p-7">
          <h2 className="text-xl font-bold mb-3">
            Información de usuario
          </h2>

          <p className="text-muted-foreground">
            Sesión iniciada como:
          </p>

          <strong className="block break-all sm:break-normal">
            {String(data.claims.email ?? "")}
          </strong>

          <p className="mt-5 text-sm text-muted-foreground">
            El panel de control está en construcción.
          </p>
        </div>
      </div>
    </main>
  );
}
