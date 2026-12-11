
# TXIRBIL Planta 4.0

Plataforma web de gestión industrial para
TXIRBIL Mecanizados S.L.

Proyecto de Digitalización aplicada a los sectores productivos.

## Descripción

TXIRBIL Planta 4.0 es una plataforma digital diseñada
para mejorar la gestión de una planta industrial.

Permite centralizar la información de producción,
calidad y mantenimiento, además de incorporar
herramientas de análisis de datos e inteligencia artificial.

## Funcionalidades

- Gestión de órdenes de fabricación.
- Control de producción.
- Registro de incidencias.
- Seguimiento de calidad.
- Panel de indicadores industriales.
- Clasificación de incidencias mediante IA.
- Asistente inteligente para consultas.
- Sistema de autenticación y gestión de usuarios.

## Tecnologías utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- Vercel
- Google Gemini
- Recharts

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