import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Droplets,
  Factory,
  HeartPulse,
  MapPin,
  Plane,
  TrainFront,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";

const sectors: {
  name: string;
  description: string;
  icon: LucideIcon;
  colors: string;
}[] = [
  {
    name: "Eólico",
    description: "Piezas de precisión para el sector de la energía eólica.",
    icon: Wind,
    colors: "border-t-teal-400 bg-teal-400/10 text-teal-300",
  },
  {
    name: "Ferroviario",
    description: "Componentes mecanizados para aplicaciones ferroviarias.",
    icon: TrainFront,
    colors: "border-t-sky-400 bg-sky-400/10 text-sky-300",
  },
  {
    name: "Aeronáutico",
    description: "Fabricación de precisión para un sector exigente.",
    icon: Plane,
    colors: "border-t-violet-400 bg-violet-400/10 text-violet-300",
  },
  {
    name: "Hidráulico",
    description: "Piezas a plano para sistemas hidráulicos.",
    icon: Droplets,
    colors: "border-t-amber-400 bg-amber-400/10 text-amber-300",
  },
  {
    name: "Sanitario",
    description: "Mecanizado de componentes para el sector sanitario.",
    icon: HeartPulse,
    colors: "border-t-rose-400 bg-rose-400/10 text-rose-300",
  },
];

const machines = [
  { code: "TC-01", name: "Torno CNC 2 ejes", year: 2012, rate: 45, shifts: 2 },
  {
    code: "TC-02",
    name: "Torno CNC con herramienta motorizada",
    year: 2019,
    rate: 55,
    shifts: 3,
  },
  {
    code: "TC-03",
    name: "Torno CNC de cabezal móvil",
    year: 2021,
    rate: 60,
    shifts: 3,
  },
  {
    code: "CM-01",
    name: "Centro de mecanizado vertical 3 ejes",
    year: 2015,
    rate: 50,
    shifts: 2,
  },
  {
    code: "CM-02",
    name: "Centro de mecanizado vertical 3 ejes",
    year: 2020,
    rate: 55,
    shifts: 3,
  },
  {
    code: "CM-03",
    name: "Centro de mecanizado 5 ejes",
    year: 2009,
    rate: 85,
    shifts: 3,
  },
  {
    code: "RE-01",
    name: "Rectificadora cilíndrica CNC",
    year: 2014,
    rate: 60,
    shifts: 2,
  },
  {
    code: "FC-01",
    name: "Fresadora convencional",
    year: 1998,
    rate: 35,
    shifts: 1,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="industrial-gradient motion-color-drift relative isolate overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="motion-float absolute -right-20 -top-24 size-72 rounded-full bg-cyan-300/20 blur-3xl sm:size-96" />
          <div className="motion-float-delayed absolute -bottom-28 right-1/4 size-64 rounded-full bg-violet-400/20 blur-3xl sm:size-80" />
          <div className="absolute left-1/3 top-10 size-40 rounded-full bg-orange-300/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div className="max-w-2xl">
            <div className="motion-rise mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-teal-100 shadow-lg shadow-slate-950/10 backdrop-blur-sm">
              <MapPin size={16} aria-hidden="true" />
              TXIRBIL Mecanizados · Bizkaia
            </div>

            <h1 className="motion-rise text-4xl font-black leading-tight tracking-tight [animation-delay:100ms] sm:text-5xl lg:text-6xl">
              Precisión que
              <span className="mt-1 block bg-gradient-to-r from-amber-200 via-orange-300 to-pink-300 bg-clip-text text-transparent">
                da forma al futuro.
              </span>
            </h1>

            <p className="motion-rise mt-6 max-w-xl text-lg leading-8 text-white/85 [animation-delay:200ms] sm:text-xl">
              Mecanizado de precisión por subcontratación. Fabricamos piezas a
              plano para industrias donde la calidad y la fiabilidad cuentan.
            </p>

            <div className="motion-rise mt-8 flex flex-wrap gap-3 [animation-delay:300ms]">
              <Link
                href="/protected"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-orange-400 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-orange-950/20 transition-transform hover:-translate-y-0.5 hover:from-amber-200 hover:to-orange-300"
              >
                Acceso a planta <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#quienes-somos"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Conócenos
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-300/20 via-sky-400/10 to-orange-400/20 blur-2xl"
            />
            <div className="motion-rise relative rounded-3xl border border-white/15 bg-slate-950/45 p-5 shadow-2xl backdrop-blur sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                    TXIRBIL · Planta
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Experiencia que se nota en cada pieza.
                  </p>
                </div>
                <div className="rounded-xl bg-orange-400/15 p-3 text-orange-300">
                  <Factory size={24} aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">1994</p>
                  <p className="mt-1 text-xs text-slate-400">Año de fundación</p>
                </div>
                <div className="rounded-xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">34</p>
                  <p className="mt-1 text-xs text-slate-400">Personas en el equipo</p>
                </div>
                <div className="rounded-xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">8</p>
                  <p className="mt-1 text-xs text-slate-400">Máquinas en planta</p>
                </div>
                <div className="rounded-xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">ISO 9001</p>
                  <p className="mt-1 text-xs text-slate-400">Calidad certificada</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-teal-300/15 bg-teal-300/[0.07] p-4">
                <BadgeCheck
                  className="shrink-0 text-teal-300"
                  size={20}
                  aria-hidden="true"
                />
                <p className="text-sm text-slate-200">
                  EN 9100 en proceso para el sector aeronáutico.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="quienes-somos"
        className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-14"
      >
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-300">
            Quiénes somos
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Un taller familiar. Una mirada de futuro.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-7 text-muted-foreground sm:text-lg">
          <p>
            Somos un taller de mecanizado de precisión por subcontratación en la
            margen izquierda de Bizkaia. Desde 1994, fabricamos piezas a plano
            para clientes de distintos sectores industriales.
          </p>
          <p>
            TXIRBIL es una empresa familiar de segunda generación. Un equipo de
            34 personas trabaja en varios turnos, con la calidad como parte
            esencial de cada proceso.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1.5 text-sm font-medium text-teal-200">
              <BadgeCheck size={16} aria-hidden="true" /> ISO 9001
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1.5 text-sm font-medium text-orange-200">
              <Users size={16} aria-hidden="true" /> Empresa familiar
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-300">
              Sectores
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Experiencia en industrias diversas.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Fabricamos piezas a plano para clientes de cinco sectores
              industriales.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {sectors.map(({ name, description, icon: Icon, colors }, index) => (
              <article
                key={name}
                className={`industrial-card motion-rise border-t-4 p-5 ${colors}`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="mb-5 inline-flex rounded-xl bg-current/10 p-3">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="maquinas"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-8 flex items-start gap-4">
          <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-300">
            <Factory size={25} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-300">
              Medios productivos
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Parque de máquinas
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Ocho máquinas para diferentes procesos de mecanizado y
              rectificado.
            </p>
          </div>
        </div>

        <div className="hidden overflow-x-auto rounded-2xl border bg-card shadow-sm md:block">
          <table className="w-full min-w-[700px] text-left text-sm">
            <caption className="sr-only">
              Parque de máquinas de TXIRBIL Mecanizados
            </caption>
            <thead className="bg-muted/70 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-4">Código</th>
                <th scope="col" className="px-5 py-4">Máquina</th>
                <th scope="col" className="px-5 py-4">Año</th>
                <th scope="col" className="px-5 py-4">Coste por hora</th>
                <th scope="col" className="px-5 py-4">Turnos</th>
              </tr>
            </thead>
            <tbody>
              {machines.map((machine) => (
                <tr
                  key={machine.code}
                  className="border-t border-border/70 transition-colors hover:bg-muted/40"
                >
                  <th scope="row" className="px-5 py-4 font-mono font-bold text-teal-300">
                    {machine.code}
                  </th>
                  <td className="px-5 py-4 font-medium text-card-foreground">
                    {machine.name}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{machine.year}</td>
                  <td className="px-5 py-4 text-muted-foreground">{machine.rate} €/h</td>
                  <td className="px-5 py-4 text-muted-foreground">{machine.shifts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 md:hidden">
          {machines.map((machine) => (
            <li key={machine.code} className="industrial-card p-4">
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-md bg-teal-400/10 px-2.5 py-1 font-mono text-sm font-bold text-teal-300">
                  {machine.code}
                </span>
                <span className="text-xs text-muted-foreground">{machine.year}</span>
              </div>
              <h3 className="mt-3 min-h-10 text-sm font-semibold leading-5">
                {machine.name}
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-border/70 pt-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">Coste por hora</dt>
                  <dd className="mt-1 font-semibold">{machine.rate} €/h</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Turnos</dt>
                  <dd className="mt-1 font-semibold">{machine.shifts}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="industrial-gradient motion-color-drift overflow-hidden rounded-3xl p-6 text-center text-white shadow-xl shadow-teal-950/15 sm:p-10 md:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-100">
            TXIRBIL Planta 4.0
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-black sm:text-3xl">
            Conoce nuestra planta desde dentro.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Accede a la plataforma para explorar sus módulos de producción y
            calidad.
          </p>
          <Link
            href="/protected"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 transition-transform hover:-translate-y-0.5 hover:bg-amber-200"
          >
            Acceso a planta <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
