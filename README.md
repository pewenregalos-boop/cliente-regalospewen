# Regalos Pewen

Sitio de una microempresa familiar en Tomé. Abre en Portada y muestra una sección a la vez, con un índice lateral en escritorio y un menú superior en móvil. Los enlaces directos como `/#catalogo` abren la sección correspondiente.
Inicio lee de D1 las categorías, productos publicados o agotados y noticias publicadas
que se gestionan en `/admin`. Al abrir la portada se destaca la última noticia y el
producto más reciente. En `/#catalogo`, cada tarjeta muestra la imagen, el nombre
y hasta dos líneas de descripción. Toda la tarjeta abre su categoría, donde se muestran los productos. Los borradores
no se muestran. Los contactos y horarios se editan en [data/tienda.ts](./data/tienda.ts).

**Catálogo público:** `/catalogo` lista las categorías; `/catalogo/[categoria]`
permite buscar dentro de una categoría. `/catalogo/busqueda?q=taza` busca en todo
el catálogo y `/catalogo/busqueda/detalle/[id]` abre la ficha del producto con su
galería. Solo se muestran productos publicados o agotados. Si una categoría
tiene el slug reservado `busqueda`, se abre en `/catalogo/busqueda?categoria=busqueda`.
Las vistas del catálogo conservan el menú público de Inicio: lateral en escritorio
y plegable en móvil. El panel `/admin` usa su propio menú de secciones.
Para probar el recorrido en navegador con el servidor y la excepción local activos:
`node --test tests/catalogo.local.test.ts`.
El logo, favicon y sello WebP vienen del kit del negocio. Las ilustraciones SVG son reemplazables por fotografías.

### Organización de la página

- El código fuente usa TypeScript estricto: `.tsx` para componentes con JSX y `.ts` para datos, acciones y configuración. Ejecuta `pnpm typecheck` para comprobar los tipos.
- [app/page.tsx](./app/page.tsx) compone la navegación, las seis secciones y el pie. Cada sección es hija directa de `main`: el menú y el CSS usan su `id` para abrirla mediante enlaces como `/#catalogo`.
- [componentes/base](./componentes/base) reúne las piezas compartidas: `MarcoSeccion` organiza el ancho y la franja de fondo; `TituloSeccion` presenta el rótulo y el encabezado.
- [componentes/secciones](./componentes/secciones) adapta el patrón de la bóveda de `plantilla-web` a la identidad de Pewen, sin depender del otro repositorio. Catálogo y novedades tienen sus propias tarjetas.
- Solo la navegación y el formulario necesitan estado en el navegador. La validación y el envío de correo permanecen en [la acción de servidor](./app/acciones/cotizar.ts).

### Estilos y carruseles

Los estilos usan Tailwind 3. Colores, medidas, tipografías y animaciones se definen en
[tailwind.config.ts](./tailwind.config.ts); las clases compartidas están en
[componentes/base/estilos.ts](./componentes/base/estilos.ts). `app/estilo.css` solo contiene
las directivas de Tailwind.

[Carrusel](./componentes/base/Carrusel/Carrusel.tsx) muestra las flechas dentro y una barra
segmentada que marca el tiempo. Se pausa y crece levemente con el mouse encima, con foco de
teclado o manteniendo el dedo apretado. Si se pide movimiento reducido, no avanza ni crece.
La portada usa `forma="imagen"` (5 segundos) y «Quiénes somos» `forma="relato"` (8 segundos,
imagen difuminada hacia el párrafo). Las duraciones y el crecimiento están en `animation` y
`scale.pausa` de la configuración. Las fotos están en `fotosPortada` y `relatos` de
[data/tienda.ts](./data/tienda.ts) y las versiones web en `public/fotos/` (WebP, lado mayor
de 1200 px); los originales siguen en `public/image/Fotos/`. Cada diapositiva de la portada
elige un diseño (`mosaico`, `album` o `columnas`) en
[ComposicionFotos](./componentes/secciones/ComposicionFotos.tsx).

### Desarrollo y verificación

Con Node.js 24 y pnpm 9.15.9:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev` aplica primero las migraciones pendientes a la base local y después
inicia el sitio. Si hay una migración nueva, Wrangler pide confirmarla.

Abre <http://127.0.0.1:3000/>. Para validar antes de publicar:

```sh
pnpm lint
pnpm typecheck
pnpm test:auth
pnpm run build:worker
pnpm run preview --local
```

El preview sirve el Worker empaquetado. En la URL que imprime Wrangler, comprueba
Inicio y Catálogo, y que `/admin` y `/api/admin/productos` denieguen el acceso
sin token. El preview no activa la excepción de `pnpm dev`.
GitHub Actions ejecuta lint, tipos, pruebas de autenticación y build; no despliega.

### Despliegue (solo con autorización)

Antes de habilitar la publicación automática:

1. Confirma los recursos de producción. En [wrangler.jsonc](./wrangler.jsonc),
   comprueba que `database_id` sea el de la base autorizada y verifica que exista
   el bucket `IMAGENES` y la referencia al propio Worker.
2. Configura Cloudflare Access y el correo como se indica abajo. No actives la
   excepción de desarrollo en producción.
3. Con autorización, revisa las migraciones pendientes: `pnpm run deploy` las
   aplica a la base de producción antes de publicar, también si lo ejecutas en tu
   equipo. Los datos y las imágenes de desarrollo no se copian al desplegar.
4. Conecta Cloudflare Workers Builds al Worker `cliente-regalospewen` con estos ajustes:

| Ajuste | Valor |
| --- | --- |
| Rama de producción | `main` |
| Directorio raíz | `/` |
| Comando de compilación | `pnpm run build:worker` |
| Comando de despliegue | `pnpm run deploy` |
| Compilaciones de otras ramas | Desactivadas |

El token que usa Workers Builds necesita el permiso `D1: Edit` para aplicar las
migraciones. Las versiones subidas desde otras ramas usan los recursos de
producción, por eso se dejan desactivadas.

Una vez conectado, un push a `main` puede desplegar automáticamente. Después de
un despliegue autorizado, comprueba el catálogo y el acceso al panel con una
cuenta autorizada y otra sin acceso. Si usas un dominio propio, protege el
dominio con Access y desactiva `workers.dev` y las URL de preview para no dejar
entradas públicas alternativas.

**Recursos locales:** `DB` simula D1 y `IMAGENES` simula R2; los datos quedan en
`.wrangler/`. No uses `--remote` para desarrollar. El código solo usa los nombres
`DB` e `IMAGENES`: al publicarlo, Cloudflare conecta los recursos de producción.
Regenera sus tipos con `pnpm tipos:worker`.

**Cloudflare Access:** protege `/admin`, `/admin/*`, `/api/admin` y `/api/admin/*`
con una aplicación y una política restringida al personal autorizado. Configura
`CF_ACCESS_ISSUER` (`https://<equipo>.cloudflareaccess.com`, sin barra final) y
`CF_ACCESS_AUD` (Application Audience) en el Worker. Sin configuración o sin una
aserción válida se rechaza el acceso. No guardes tokens de sesión en el repositorio.

| Variable | Dónde se configura | Uso |
| --- | --- | --- |
| `CF_ACCESS_ISSUER` | Worker | Emisor de los tokens de Cloudflare Access. |
| `CF_ACCESS_AUD` | Worker | Identificador de audiencia de la aplicación de Access. |
| `CORREO_REMITENTE` | Secreto del Worker | Dirección autorizada para enviar las cotizaciones. |
| `NEXT_PUBLIC_SITE_URL` | Entorno de compilación (opcional) | URL canónica completa para los metadatos. |
| `DEV_AUTH_BYPASS` | `.dev.vars` local, no versionado | Excepción de `pnpm dev` en loopback; apagada por defecto. |

Para pruebas administrativas con `pnpm dev` (solo loopback), copia
`.dev.vars.example` a `.dev.vars` y cambia el indicador local a `"true"` solo
mientras lo necesites. Con el valor por defecto no hay excepción. El build de
producción, también en preview, siempre exige Access. Pruebas: `pnpm test:auth`.

**Imágenes:** `POST /api/admin/imagenes` recibe `multipart/form-data` (`archivo`
y `alt` opcional). Admite JPG, PNG y WebP hasta 3 MiB; extensión, MIME y firma
deben coincidir. Devuelve `201` con la clave y la URL en `Location`. La lectura
es pública en `GET /api/imagenes/[clave]`; `DELETE /api/admin/imagenes/[clave]`
requiere autorización y devuelve `409` si la imagen sigue en uso.
Para repetir las pruebas, aplica `pnpm exec wrangler d1 migrations apply DB --local`,
activa la excepción local, inicia `pnpm dev` en el puerto 3000 y ejecuta
`node --test tests/imagenes.local.test.ts`. Al terminar, desactiva la excepción.

**API administrativa:** `/api/admin/categorias`, `/api/admin/productos` y
`/api/admin/noticias` admiten `GET` (listar) y `POST` (crear). En `/<id>` se
puede leer (`GET`), reemplazar (`PUT`, cuerpo completo) o borrar (`DELETE`).
El slug sale del título; las colisiones usan `-2`, `-3`, etc. Una categoría
puede llevar `imagen_id`. Productos y noticias aceptan `imagenes`, un arreglo
ordenado de IDs; el primero es la portada. Solo se eliminan de D1 y R2 las
imágenes desvinculadas que ya no tengan ninguna referencia.

En noticias, `descripcion` es el resumen y `contenido` es el texto Markdown
completo; se conserva literalmente, sin generar ni habilitar HTML. Aplica
las migraciones locales antes de usar la API. Con el servidor local y la excepción
activa, ejecuta `node --test tests/categorias.local.test.ts`, después
`node --test tests/productos.local.test.ts` y `node --test tests/noticias.local.test.ts`.
Desactiva la excepción y ejecuta `node --test tests/admin-denegado.local.test.ts`.

**Panel del taller:** abre `/admin`, elige Categorías, Productos o Noticias y pulsa
«Crear» o «Editar». Para crear un producto necesitas una categoría. Las fotos
se suben al guardar, no al seleccionarlas; la primera de la lista es la portada.
Puedes describirlas, cambiarlas de orden o quitarlas antes de guardar. Se pide
confirmación antes de borrar un registro. Las noticias separan resumen y texto
completo en Markdown. En local, activa la excepción únicamente durante la revisión.
Para repetir el recorrido móvil con el servidor local en el puerto 3000 y Edge
instalado: `node --test tests/panel.local.test.ts` (puedes elegir otro canal de
Chromium instalado mediante `NAVEGADOR_PRUEBAS`).

**Correo de cotizaciones (requisito de producción).** Habilita el envío de correo en
la cuenta Cloudflare y verifica `pewenregalos@gmail.com` como destino autorizado
antes de desplegar el binding `CORREO` declarado en [wrangler.jsonc](./wrangler.jsonc).
Configura `CORREO_REMITENTE` como secreto del Worker (`pnpm exec wrangler secret put CORREO_REMITENTE`):
su valor debe ser una dirección de un dominio propio autorizado para enviar, no el Gmail de destino.
El formulario valida en servidor, descarta el campo trampa y solo confirma cuando
el proveedor acepta el correo. No persiste consultas ni registra su contenido.
Tras configurar el remitente, comprueba la recepción enviando una cotización de prueba.