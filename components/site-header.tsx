
import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { Factory } from "lucide-react";

export function SiteHeader() {
  return (
    <nav className="w-full bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4 px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="industrial-gradient rounded-xl p-2 text-white">
            <Factory size={25} />
          </div>

          <div>
            <span className="block font-extrabold text-lg text-blue-950">
              TXIRBIL
            </span>
            <span className="block text-xs text-teal-700 font-semibold">
              PLANTA 4.0
            </span>
          </div>
        </Link>

        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense fallback={<span>Cargando...</span>}>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </nav>
  );
}
