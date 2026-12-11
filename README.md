
# TXIRBIL Planta 4.0

Plataforma web de gestión industrial para
TXIRBIL Mecanizados S.L.

Proyecto de Digitalización aplicada a los sectores productivos.

## 1. Descripción del proyecto

TXIRBIL Planta 4.0 es una plataforma web MES/ERP ligero para TXIRBIL
Mecanizados S.L., un taller de mecanizado de precisión por subcontratación en
Bizkaia. Su objetivo es digitalizar el trabajo a pie de máquina y centralizar
la gestión de la planta: trazabilidad de órdenes de fabricación, imputación de
partes de trabajo por máquina y turno, control de calidad dimensional y visual,
y asistencia operativa apoyada por IA.

El producto está en desarrollo. En la versión actual están implementadas la
portada, la autenticación y la estructura de navegación de la zona privada; las
secciones operativas todavía son páginas base y no realizan los flujos de
producción, calidad o consulta de datos descritos como objetivo.

### Módulos actuales y objetivo funcional

- **Portada pública** (`/`): presenta TXIRBIL y facilita el acceso a planta.
- **Autenticación** (`/auth/*`): inicio de sesión, registro, confirmación por
  correo y recuperación o actualización de contraseña con Supabase Auth.
- **Zona privada** (`/protected/*`): Panel de control, Órdenes de fabricación,
  Partes e incidencias, Calidad y Asistente IA. La sesión está protegida; las
  páginas operativas muestran su título y estructura, pero aún no implementan
  la lógica de negocio.
- **Páginas legales** (`/legal/*`): aviso legal, privacidad y cookies con
  estructura básica, pendientes de contenido.
- **Datos de planta**: `supabase/01-esquema.sql` define nueve tablas y activa
  RLS. La interfaz aún no consulta ni modifica esas tablas.
- **Evolución prevista**: digitalización de partes en tiempo real,
  seguimiento de órdenes, controles de calidad y un asistente para consultas
  operativas. Estos flujos todavía no están integrados.

### Stack tecnológico

- **Framework full-stack:** Next.js 16 con App Router, React 19 y TypeScript.
  La aplicación no contiene Server Actions ni API Routes de negocio; el único
  Route Handler es `/auth/confirm`, para verificar enlaces de Supabase Auth.
- **Interfaz y estilos:** Tailwind CSS, componentes con patrón shadcn/ui y
  primitivas Radix UI, e iconos Lucide React. La interfaz es responsive para
  navegador de escritorio, móvil y tablet de planta.
- **BaaS y persistencia:** Supabase PostgreSQL, con el esquema y RLS definidos
  en SQL, y Supabase Auth mediante `@supabase/ssr`. Auth gestiona las sesiones;
  la autorización por roles de negocio aún no está implementada.
- **Inteligencia artificial:** el Asistente IA forma parte del objetivo del
  producto. Los paquetes `ai` y `@ai-sdk/google` están instalados, pero no hay
  llamadas a modelos ni integración funcional en la aplicación.
- **Otros:** `next-themes` para el tema y Geist mediante `next/font/google`.
  Recharts está instalado, pero aún no se usa en funcionalidades.

## 3. Arquitectura del sistema

El navegador se comunica con Next.js mediante HTTPS. El Proxy de Next.js
actualiza la sesión de Supabase y, en rutas privadas, redirige a `/auth/login`
cuando falta una sesión válida; además, el layout de `/protected` vuelve a
comprobarla. Supabase Auth proporciona autenticación, pero no hay todavía
autorización de negocio por roles. PostgreSQL tiene un esquema con RLS
definido, aunque la interfaz aún no consulta las tablas. El Asistente IA está
previsto, pero no está conectado.

```mermaid
flowchart TD
    subgraph CLIENTE["Capa cliente"]
        USUARIO["Usuario de planta o responsable"]
        NAVEGADOR["Navegador web<br/>Ordenador, móvil o tablet"]
        USUARIO --> NAVEGADOR
    end

    subgraph APLICACION["Capa de aplicación — Next.js App Router"]
        PROXY["Proxy de Next.js<br/>proxy.ts — sesión y redirecciones"]
        ROUTER["Enrutamiento App Router"]
        PUBLICA["Ruta pública<br/>/"]
        ACCESO["Flujo de acceso<br/>/auth/*"]
        PRIVADA["Núcleo operativo protegido<br/>/protected/*<br/>Panel, Órdenes, Partes, Calidad, Asistente<br/>Estructura actual; lógica operativa pendiente"]
        LEGAL["Páginas legales<br/>/legal/*"]
        CONFIRMAR["Route Handler<br/>/auth/confirm"]

        PROXY --> ROUTER
        ROUTER --> PUBLICA
        ROUTER --> ACCESO
        ROUTER --> PRIVADA
        ROUTER --> LEGAL
        ROUTER --> CONFIRMAR
    end

    subgraph SERVICIOS["Capa de servicios e infraestructura"]
        AUTH["Supabase Auth<br/>Autenticación y sesión"]
        POSTGRES["Supabase PostgreSQL<br/>Esquema de 9 tablas; RLS definido"]
        ESQUEMA["supabase/01-esquema.sql<br/>Aplicación manual del esquema"]
        ASISTENTE["Asistente IA<br/>Previsto; aún no integrado"]
    end

    NAVEGADOR -->|HTTPS| PROXY
    PROXY -->|HTTPS — cookies y getClaims| AUTH
    ACCESO -->|HTTPS mediante Supabase SSR| AUTH
    PRIVADA -->|Comprobación de sesión con getClaims| AUTH
    CONFIRMAR -->|verifyOtp sobre HTTPS| AUTH
    ESQUEMA -->|SQL — definición de tablas y RLS| POSTGRES
    PRIVADA -.->|Consultas con RLS, pendientes de implementar| POSTGRES
    PRIVADA -.->|API/LLM, integración prevista| ASISTENTE
```

La aplicación no dispone de una API de negocio separada. El esquema SQL activa
RLS, pero las políticas por rol no están implementadas; el archivo
`supabase/02-acceso-temporal-sprint2.sql`, si se aplica, contiene políticas
temporales amplias para usuarios autenticados y no debe considerarse un control
de acceso por roles para producción.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Gorkai67/digi-txirbil-project.git
```

Entrar en la carpeta:

```bash
cd digi-txirbil-project
```

Instalar dependencias:

```bash
npm install
```

Crear el archivo de variables de entorno:

```bash
cp .env.example .env.local
```

Configurar las variables necesarias de Supabase
y los servicios utilizados por la aplicación.

Iniciar el servidor:

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:3000

## Desarrollo

Para comprobar que el proyecto compila:

```bash
npm run build
```

Para ejecutar el análisis de código:

```bash
npm run lint
```

## Seguridad

Las credenciales y variables privadas deben
almacenarse en variables de entorno.

No subir archivos `.env` ni claves privadas
al repositorio.

## Autor

Proyecto académico de Digitalización industrial.

## Licencia

Proyecto educativo.
1