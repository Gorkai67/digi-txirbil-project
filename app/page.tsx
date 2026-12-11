
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  ClipboardList,
  ShieldCheck,
  Factory,
  ArrowRight,
  Settings,
  Gauge,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Control de producción",
    description:
      "Consulta las órdenes de fabricación y controla el estado de cada trabajo en tiempo real.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: BarChart3,
    title: "Análisis de datos",
    description:
      "Visualiza indicadores de rendimiento y descubre oportunidades de mejora.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: BrainCircuit,
    title: "Inteligencia artificial",
    description:
      "Clasifica incidencias automáticamente y recibe ayuda mediante un asistente inteligente.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: ShieldCheck,
    title: "Control de calidad",
    description:
      "Registra incidencias y supervisa la calidad de los procesos de fabricación.",
    color: "bg-orange-100 text-orange-700",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* PORTADA */}
      <section className="industrial-gradient text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm mb-8">
              <Factory size={17} />
              Digitalización industrial
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              TXIRBIL
              <span className="block text-amber-300">
                Planta 4.0
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-2xl mb-9">
              La transformación digital de nuestra planta.
              Controlamos la producción, mejoramos la calidad
              y optimizamos los procesos mediante tecnología
              e inteligencia artificial.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/protected"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-slate-900 hover:bg-amber-300"
              >
                Acceder al panel
                <ArrowRight size={19} />
              </Link>

              <a
                href="#funcionalidades"
                className="rounded-xl border border-white/50 px-6 py-3.5 font-semibold hover:bg-white/10"
              >
                Descubrir funcionalidades
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INDICADORES */}
      <section className="max-w-6xl mx-auto w-full px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="industrial-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                <Activity size={22} />
              </div>
              <span className="font-semibold">Producción</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Seguimiento de órdenes de fabricación.
            </p>
          </div>

          <div className="industrial-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                <Gauge size={22} />
              </div>
              <span className="font-semibold">Rendimiento</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Control de indicadores industriales.
            </p>
          </div>

          <div className="industrial-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-lg bg-amber-100 p-2 text-amber-700">
                <Settings size={22} />
              </div>
              <span className="font-semibold">Optimización</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Mejora continua de los procesos.
            </p>
          </div>
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section
        id="funcionalidades"
        className="max-w-6xl mx-auto w-full px-6 py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-bold uppercase tracking-widest text-teal-700">
            Nuestra plataforma
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Una fábrica más inteligente
          </h2>

          <p className="text-muted-foreground text-lg">
            Todas las herramientas necesarias para gestionar
            una planta industrial desde un único lugar.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="industrial-card p-7"
              >
                <div
                  className={`inline-flex rounded-xl p-3 mb-5 ${feature.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-20">
        <div className="industrial-gradient rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            El futuro de la industria empieza aquí
          </h2>

          <p className="text-white/80 max-w-xl mx-auto mb-7">
            Accede a la plataforma y descubre una nueva forma
            de gestionar la producción industrial.
          </p>

          <Link
            href="/protected"
            className="inline-flex items-center gap-2 bg-white text-slate-900 rounded-xl px-6 py-3 font-bold hover:bg-amber-300"
          >
            Entrar a TXIRBIL
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
