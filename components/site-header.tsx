
import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { Factory } from "lucide-react";

export function SiteHeader() {
  return (
    <nav className="w-full border-b bg-background shadow-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="industrial-gradient rounded-xl p-2 text-white">
            <Factory size={25} />
          </div>

          <div>
            <span className="block font-extrabold text-lg text-foreground">
              TXIRBIL
            </span>
            <span className="block text-xs font-semibold text-teal-700 dark:text-teal-300">
              PLANTA 4.0
            </span>
          </div>
        </Link>

        <div className="w-full min-w-0 sm:w-auto">
          {!hasEnvVars ? (
            <EnvVarWarning />
          ) : (
            <Suspense
              fallback={
                <span className="block text-right text-xs text-muted-foreground">
                  Cargando...
                </span>
              }
            >
              <AuthButton />
            </Suspense>
          )}
        </div>
      </div>
    </nav>
  );
}
