"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  ClipboardList,
  Factory,
  Gauge,
  type LucideIcon,
} from "lucide-react";

const sections: {
  href: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { href: "/protected", label: "Panel de control", icon: Gauge },
  {
    href: "/protected/ordenes",
    label: "Órdenes de fabricación",
    icon: ClipboardList,
  },
  {
    href: "/protected/planta",
    label: "Partes e incidencias",
    icon: Factory,
  },
  { href: "/protected/calidad", label: "Calidad", icon: BarChart3 },
  { href: "/protected/asistente", label: "Asistente IA", icon: Bot },
];

export function ProtectedNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación de la zona privada"
      className="border-b bg-card"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-3 py-2 sm:grid-cols-3 sm:px-6 lg:flex lg:flex-wrap lg:justify-center">
        {sections.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg px-2 text-left text-xs font-medium leading-tight transition-colors sm:px-3 sm:text-sm lg:w-auto ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="shrink-0" size={17} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
