export function LegalPage({ title }: { title: string }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
        TXIRBIL Planta 4.0 · Información legal
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <section
        aria-label={`Contenido de ${title}`}
        className="mt-8 min-h-48 break-words rounded-xl border bg-card p-4 text-muted-foreground shadow-sm sm:p-6"
      >
        Contenido pendiente de redacción.
      </section>
    </main>
  );
}
