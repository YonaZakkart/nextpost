# NexPost

[![CI](https://github.com/YonaZakkart/nextpost/actions/workflows/ci.yml/badge.svg)](https://github.com/YonaZakkart/nextpost/actions/workflows/ci.yml)

Panel editorial minimalista para una comunidad de escritores, construido con React y la API
pública de [JSONPlaceholder](https://jsonplaceholder.typicode.com).

**[English version →](../README.md)**

![Página de inicio de NexPost](screenshots/home.webp)

> Proyecto del Bootcamp **Desarrollador Web Front-End 1**.

## Qué hace

- **Inicio** — portada editorial con contadores en vivo de miembros, historias y empresas.
- **Usuarios** — directorio con búsqueda por nombre, correo o empresa.
- **Detalle por usuario** — perfil y todas las publicaciones de ese miembro.
- **Publicaciones** — tablero con crear, editar y eliminar, validación de campos obligatorios
  y notificaciones.
- **Interfaz bilingüe** — inglés por defecto y español mediante i18next, guardado por navegador.
- **Tema oscuro responsive** — Tailwind CSS 4 con tokens de diseño propios.

| Directorio de usuarios | Detalle por usuario | Editor de publicaciones |
| --- | --- | --- |
| ![Usuarios](screenshots/users.webp) | ![Detalle](screenshots/detail.webp) | ![Editor](screenshots/posts.webp) |

## Stack

| Área | Elección |
| --- | --- |
| UI | React 19 |
| Empaquetado | Vite 8 |
| Rutas | React Router 7 |
| Cliente HTTP | Axios |
| Internacionalización | i18next + react-i18next |
| Estilos | Tailwind CSS 4 |
| Calidad | ESLint 10 + GitHub Actions |

## Requisitos y puesta en marcha

Requiere Node `^20.19.0` o `>=22.12.0`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`VITE_API_URL` es opcional; si no existe, la aplicación usa
`https://jsonplaceholder.typicode.com` por defecto.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el bundle de producción en `dist/` |
| `npm run preview` | Sirve el bundle de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

## Rutas

| Ruta | Vista |
| --- | --- |
| `/` | Inicio con métricas de la comunidad |
| `/users` | Directorio de usuarios con búsqueda |
| `/users/:userId` | Detalle del usuario y sus publicaciones |
| `/posts` | Publicaciones con crear, editar y eliminar |
| `*` | Página 404 |

## Estructura del proyecto

```text
src/
├── components/   # layout, UI compartida y componentes por función
├── hooks/        # peticiones, estado de carga y título del documento
├── i18n/         # configuración de i18next y diccionarios EN/ES
├── pages/        # vistas por ruta
├── services/     # cliente Axios y endpoints de JSONPlaceholder
└── utils/        # utilidades compartidas
```

## Despliegue

El proyecto está listo para Vercel. `vercel.json` reescribe todas las rutas hacia
`index.html` para que las rutas del cliente sigan funcionando al recargar.

La guía paso a paso está en [deployment.md](deployment.md) (en inglés). Resumen:

1. Importa el repositorio en Vercel con el preset **Vite**.
2. Define `VITE_API_URL=https://jsonplaceholder.typicode.com`.
3. Despliega; cada push a `main` genera una nueva versión de producción.

## Documentación

- [Arquitectura](architecture.md) — stack, flujo de datos, estado y convenciones (inglés).
- [Despliegue](deployment.md) — configuración de Vercel y comprobaciones posteriores (inglés).
- [README en inglés](../README.md).

## Notas

JSONPlaceholder es una API de prueba: `POST`, `PUT` y `DELETE` responden correctamente pero
no guardan nada. NexPost aplica cada cambio al estado del cliente durante la sesión, así que
recargar la página restaura las 100 publicaciones originales.
