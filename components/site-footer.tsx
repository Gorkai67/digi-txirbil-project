
import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-5">
        <div className="text-center sm:text-left">
          <p className="font-bold text-blue-950">
            TXIRBIL Planta 4.0
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            TXIRBIL Mecanizados S.L. · Proyecto educativo
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Digitalización de los procesos industriales.
          </p>
        </div>

        <ThemeSwitcher />
      </div>
    </footer>
  );
}
