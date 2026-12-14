# Analíticas UltraIP® · Consulta rápida

Web de consulta interna sobre las analíticas de video de UltraIP® (versión de producto 3.4.0, manual actualizado en noviembre de 2026).
Es un sitio estático: HTML, CSS y JavaScript, sin backend, sin dependencias y sin paso de compilación.

## Qué tiene

| Sección | Para qué sirve |
|---|---|
| **Inicio** | Buscador general, filtro por situación y lista "Necesito…" para elegir la analítica. |
| **Analíticas** | Catálogo con filtros por situación, grupo, modo (en vivo o forense) y parámetro. |
| **Ficha** | Qué es, casos de uso, pasos, tabla de parámetros, cómo evitar falsos positivos y envío a Control Center. |
| **Parámetros** | Cada campo de la pantalla: qué hace, valor por defecto y valor en cada analítica. |
| **Comparativa** | Tabla cruzada analíticas × parámetros. Permite elegir 2 o 3 analíticas para compararlas. |
| **Referencia** | Contenido de la plataforma: video, búsquedas, monitoreo, buenas prácticas, problemas y glosario. |

Atajos: `/` o `Ctrl + K` abre el buscador. El botón de luna/sol cambia entre modo claro y oscuro.

## Estructura de archivos

```
index.html            Página única
css/estilos.css       Estilos e identidad de marca
js/app.js             Lógica (rutas, filtros, buscador)
data/analiticas.js    Fichas de las analíticas, grupos y situaciones
data/parametros.js    Catálogo de parámetros
data/referencia.js    Contenido de la plataforma y glosario
assets/               Logo y favicon
netlify.toml          Configuración de Netlify
```

## Cómo editar el contenido

Todo el contenido está en la carpeta `data/`. No hace falta tocar `index.html` ni `js/app.js`.

- **Corregir un texto o un valor:** buscalo en el archivo de `data/` y cambialo. Respetá las comillas `"` y las comas del final de cada línea.
- **Sumar una analítica:** en `data/analiticas.js`, copiá un bloque `{ ... }` completo, pegalo al final de la lista (antes del `];`) y cambiá sus datos. El `id` tiene que ser único, sin espacios ni tildes.
- **Sumar un parámetro nuevo:** agregalo en `data/parametros.js` y usá su `id` en las filas `parametros` de la analítica.
- **Dónde se usa cada parámetro** y la **comparativa** se calculan solas a partir de las fichas.
- Las filas marcadas con `ref: true` muestran la etiqueta "tabla ref.": el dato viene de la tabla de referencia cruzada del manual y no de la ficha de la analítica.

## Ver la web en tu computadora

Abrí `index.html` con doble clic en el navegador. Funciona sin servidor.

## Publicar en Netlify

1. Entrá a [app.netlify.com](https://app.netlify.com) e iniciá sesión con GitHub.
2. **Add new site → Import an existing project → GitHub**.
3. Autorizá a Netlify a ver el repositorio privado `analiticas-ultraip` y elegilo.
4. Dejá **Build command** vacío y **Publish directory** en `.` (ya viene de `netlify.toml`).
5. **Deploy**. Cada vez que subas un cambio a la rama `main`, Netlify publica la nueva versión sola.

> El sitio le pide a los buscadores que no lo indexen (`noindex`), pero cualquiera con el link puede verlo.
> Si necesitás restringir el acceso, Netlify ofrece protección con contraseña en sus planes pagos.

## Pendiente para próximas etapas

- Sumar las analíticas que todavía no tienen ficha en el manual.
