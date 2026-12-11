import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Construction } from "lucide-react";

export function SectionPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="space-y-6 py-6 sm:py-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
          TXIRBIL Planta 4.0
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl break-words text-muted-foreground">
          {description}
        </p>
      </header>

      <Card className="border-dashed shadow-sm">
        <CardContent className="flex min-h-64 flex-col items-center justify-center px-4 text-center sm:px-6">
          <div className="mb-4 rounded-full bg-accent/30 p-4 text-primary">
            <Construction size={28} aria-hidden="true" />
          </div>
          <h2 className="text-lg font-semibold">Sección en desarrollo</h2>
          <p className="mt-2 max-w-md break-words text-sm text-muted-foreground">
            La estructura de esta página ya está preparada. El contenido se
            añadirá en una próxima fase del proyecto.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
