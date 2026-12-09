# Shobogenzo · Astraluz — Primera versión

Sitio estático en HTML, CSS y JavaScript, preparado para GitHub + Cloudflare Pages.
Sin dependencias, compilación, tienda de pago ni servidor.

## Contenido

- `index.html`: portada, colecciones, biblioteca sonora, historia, reseñas y contacto.
- `styles.css`: diseño adaptable para escritorio y móvil.
- `script.js`: menú móvil y año automático.
- `assets/`: imágenes optimizadas y favicon.

## Vista previa local

Abre `index.html` en el navegador o ejecuta `python3 -m http.server 8000`
desde esta carpeta y entra a http://localhost:8000.

## Publicación con GitHub + Cloudflare Pages

1. Crear un repositorio de GitHub, por ejemplo `shobogenzo-web`.
2. Subir los archivos de esta carpeta a la **raíz** del repositorio.
3. En Cloudflare: Workers & Pages → Crear → Pages → Conectar a Git.
4. Seleccionar el repositorio y la rama `main`.
5. Framework preset: `None`; Build command: dejar vacío; Output directory: `/`.
6. Publicar primero en la dirección `*.pages.dev` asignada por Cloudflare.
7. Conectar `shobogenzo.cl` después de revisar el sitio. Antes de cambiar DNS, hacer inventario de los registros actuales, en particular MX, SPF, DKIM, DMARC y otros servicios.

## Pendientes antes de publicar como sitio definitivo

- Confirmar el número comercial de WhatsApp: `+56 9 3002 3311`, ya incluido en el botón.
- Revisar los textos de historia, productos, actividades y disponibilidad.
- Confirmar permisos para reproducir públicamente los fragmentos de reseñas y sus nombres.
- Incorporar fotos originales del local y de las colecciones.
- Incorporar audios reales y enlaces/QR para cada cuenco.
- Confirmar reglas de venta y despacho nacional con Aduanas/SII antes de activar cobros.
- Completar aviso de privacidad si se añaden formularios, analítica o sistemas de seguimiento.

**Importante:** la línea ondulada del favicon es un motivo provisional y no reemplaza el logotipo oficial de Shobogenzo.
