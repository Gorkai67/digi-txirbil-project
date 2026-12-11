
import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col items-center justify-between gap-5 px-4 py-7 sm:px-6 md:flex-row md:gap-8 md:px-8">
        <div className="min-w-0 max-w-full text-center md:text-left">
          <p className="font-bold text-foreground">TXIRBIL Planta 4.0</p>
          <p className="mt-1 break-words text-xs text-muted-foreground">
            TXIRBIL Mecanizados S.L. · Proyecto educativo
          </p>
          <p className="mt-1 break-words text-xs text-muted-foreground">
            Digitalización de los procesos industriales.
          </p>
        </div>

        <div className="flex max-w-full flex-col items-center gap-3 md:items-end">
          <nav
            aria-label="Enlaces legales"
            className="flex max-w-full flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground"
          >
            <Link
              className="whitespace-nowrap hover:text-foreground hover:underline"
              href="/legal/aviso-legal"
            >
              Aviso legal
            </Link>
            <Link
              className="whitespace-nowrap hover:text-foreground hover:underline"
              href="/legal/privacidad"
            >
              Privacidad
            </Link>
            <Link
              className="whitespace-nowrap hover:text-foreground hover:underline"
              href="/legal/cookies"
            >
              Cookies
            </Link>
          </nav>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
