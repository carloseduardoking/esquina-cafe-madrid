# Café La Esquina

Página de práctica tipo landing para una cafetería de barrio de Madrid.

## Cómo arrancar el proyecto

Desde la carpeta del proyecto, instala las dependencias y arranca el servidor de desarrollo.

Con bun:

```sh
bun install
bun run dev
```

Equivalentes con npm:

```sh
npm install
npm run dev
```

Versión de Node.js recomendada: 22 LTS.

Sitio publicado: [https://esquina-cafe-madrid.lovable.app](https://esquina-cafe-madrid.lovable.app).

## Qué está simulado

El formulario de contacto es completamente simulado: valida los campos en el navegador, muestra «Enviando...» durante unos 600 ms y después muestra un mensaje de éxito, pero no envía ni almacena nada.

No hay backend, base de datos ni autenticación. Todos los datos del café (nombre, dirección, teléfono, horarios, carta y precios) y las imágenes de Unsplash son datos de ejemplo inventados.

## Cómo reiniciar los datos de ejemplo

No hay datos persistidos que reiniciar.

- Para restablecer el formulario, usa el botón «Enviar otro mensaje» después del envío o recarga la página.
- Para cambiar el contenido de ejemplo, edita los arrays y constantes de `src/components`: `menuItems` en `MenuSection.tsx`, `openingHours` en `LocationSection.tsx`, etc.

## Estructura

La página principal está en `src/routes/index.tsx` y usa estos componentes de `src/components`:

- `Header.tsx`: cabecera fija y menú móvil.
- `Hero.tsx`: portada.
- `MenuSection.tsx`: carta destacada.
- `AboutSection.tsx`: historia del café.
- `LocationSection.tsx`: horario, dirección, teléfono y mapa.
- `ContactForm.tsx`: formulario de contacto simulado.
- `Footer.tsx`: pie de página.

## Stack

- React 19 y TypeScript.
- Vite 8 con TanStack Start y TanStack Router.
- Tailwind CSS 4.
- shadcn/ui sobre Radix UI.
