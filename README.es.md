# Solvemis Embed — Calculadoras gratuitas y sin anuncios para insertar en tu web

> Inserta **31 calculadoras web estáticas** (finanzas, cine en casa, salud y veterinaria, matemáticas, negocio, redes y utilidades) en cualquier blog, aula virtual, documentación o web — **gratis, sin anuncios, sin cookies, sin clave de API y sin rastreo**.

[English](README.md) · [Español](README.es.md) · **[Generador interactivo en vivo](https://nuixalor.github.io/solvemis-embed/?lang=es)** · [solvemis.com](https://solvemis.com/es-es/)

---

## Por qué usar las calculadoras de Solvemis en tu web

- **Cero anuncios y cero rastreo:** las rutas de inserción (`/{locale}/embed/{id}/`) no cargan publicidad, ventanas emergentes ni scripts de terceros.
- **Muy ligeras:** ~6 kB de JavaScript comprimido por herramienta; cero JS fuera de la calculadora.
- **Compatibles con cualquier CMS o framework:** llevan `Content-Security-Policy: frame-ancestors *`, así que funcionan con un simple `<iframe>` en HTML, WordPress (bloque HTML personalizado), Ghost, Astro, React, Next.js o aulas virtuales como Moodle.
- **Exportación a PDF/CSV y enlaces compartibles:** funcionan también dentro del `<iframe>`.
- **59 versiones por país e idioma:** cambiando `/{locale}/` (`es-es`, `es-mx`, `en-us`, `en-gb`, `ca-es`, `eu-es`, `gl-es`, `de-de`, `fr-fr`, `pt-br`...) se adaptan idioma, moneda, unidades métricas/imperiales y formato de números.

---

## Inicio rápido (HTML o WordPress)

Pega este código en un bloque **HTML personalizado** de WordPress o en tu plantilla HTML:

### Ejemplo 1: Calculadora de distancia y pantalla de proyector (mueble o techo, inclinación y lente descentrada)

```html
<iframe
  src="https://solvemis.com/es-es/embed/projector-distance/"
  title="Calculadora de distancia y pantalla de proyector · Solvemis"
  width="100%"
  height="1200"
  style="border:0;max-width:720px"
  loading="lazy"
  allow="clipboard-write; web-share"
></iframe>
<p>
  Calculadora de distancia y pantalla de proyector:
  <a href="https://solvemis.com/es-es/calculadora-distancia-proyector/">Solvemis</a>
</p>
```

### Ejemplo 2: Calculadora de tamaño ideal de televisor

```html
<iframe
  src="https://solvemis.com/es-es/embed/tv-distance/"
  title="Calculadora de tamaño ideal de televisor · Solvemis"
  width="100%"
  height="1200"
  style="border:0;max-width:720px"
  loading="lazy"
  allow="clipboard-write; web-share"
></iframe>
<p>
  Calculadora de tamaño ideal de televisor:
  <a href="https://solvemis.com/es-es/calculadora-distancia-televisor/">Solvemis</a>
</p>
```

### Ejemplo 3: Calculadora de hipoteca

```html
<iframe
  src="https://solvemis.com/es-es/embed/mortgage/"
  title="Calculadora de hipoteca · Solvemis"
  width="100%"
  height="1200"
  style="border:0;max-width:720px"
  loading="lazy"
  allow="clipboard-write; web-share"
></iframe>
<p>
  Calculadora de hipoteca:
  <a href="https://solvemis.com/es-es/calculadora-hipoteca/">Solvemis</a>
</p>
```

### Ejemplo 4: Calculadora de dosis veterinaria (perros, gatos y otros animales)

```html
<iframe
  src="https://solvemis.com/es-es/embed/vet-dose/"
  title="Calculadora de dosis para perros, gatos y otros animales · Solvemis"
  width="100%"
  height="1200"
  style="border:0;max-width:720px"
  loading="lazy"
  allow="clipboard-write; web-share"
></iframe>
<p>
  Calculadora de dosis para perros, gatos y otros animales:
  <a href="https://solvemis.com/es-es/calculadora-dosis-perros/">Solvemis</a>
</p>
```

---

<!-- BEGIN_CATALOG (auto-synced from Solvemis) -->
## Catálogo completo (31 calculadoras insertables en español)

Formato estable de la URL del `<iframe>` (el `id` nunca cambia):

```text
https://solvemis.com/es-es/embed/{id}/
```

| ID | Calculadora | Alto (px) | Página en Solvemis |
|---|---|---:|---|
| `tv-distance` | Calculadora de tamaño ideal de televisor | `1200` | https://solvemis.com/es-es/calculadora-distancia-televisor/ |
| `dilution-mix` | Calculadora de diluciones y mezcla 2T (gasolina y aceite) | `1200` | https://solvemis.com/es-es/calculadora-diluciones-mezcla-2t/ |
| `projector-distance` | Calculadora de distancia y pantalla de proyector | `1200` | https://solvemis.com/es-es/calculadora-distancia-proyector/ |
| `vet-dose` | Calculadora de dosis para perros, gatos y otros animales | `1200` | https://solvemis.com/es-es/calculadora-dosis-perros/ |
| `pet-calories` | Calculadora de calorías y pienso para perros y gatos | `1200` | https://solvemis.com/es-es/calculadora-pienso-perros-gatos/ |
| `mortgage` | Calculadora de hipoteca | `1200` | https://solvemis.com/es-es/calculadora-hipoteca/ |
| `net-salary-es` | Calculadora de sueldo neto | `1100` | https://solvemis.com/es-es/sueldo-neto-espana/ |
| `loan` | Calculadora de préstamos | `1200` | https://solvemis.com/es-es/calculadora-prestamos/ |
| `compound-interest` | Calculadora de interés compuesto | `1200` | https://solvemis.com/es-es/calculadora-interes-compuesto/ |
| `fire` | Calculadora de libertad financiera | `1200` | https://solvemis.com/es-es/calculadora-libertad-financiera/ |
| `affordability` | ¿Qué casa me puedo permitir? | `1200` | https://solvemis.com/es-es/que-casa-me-puedo-permitir/ |
| `budget-503020` | Regla 50/30/20 | `1200` | https://solvemis.com/es-es/regla-50-30-20/ |
| `couple-expenses` | Calculadora de gastos en pareja | `1200` | https://solvemis.com/es-es/calculadora-gastos-en-pareja/ |
| `bills-account` | Calculadora de gastos anuales | `1200` | https://solvemis.com/es-es/calculadora-gastos-anuales/ |
| `bmi` | Calculadora de IMC | `580` | https://solvemis.com/es-es/calculadora-imc/ |
| `pace` | Calculadora de ritmo de carrera | `960` | https://solvemis.com/es-es/calculadora-ritmo-carrera/ |
| `onerm` | Calculadora de 1RM (peso máximo en una repetición) | `1200` | https://solvemis.com/es-es/calculadora-1rm/ |
| `heartrate` | Calculadora de zonas de frecuencia cardiaca | `1140` | https://solvemis.com/es-es/zonas-frecuencia-cardiaca/ |
| `percentage` | Calculadora de porcentajes | `720` | https://solvemis.com/es-es/calculadora-porcentajes/ |
| `graphing-calculator` | Calculadora gráfica online | `1200` | https://solvemis.com/es-es/calculadora-grafica/ |
| `grade` | Calculadora de nota final | `940` | https://solvemis.com/es-es/calculadora-nota-final/ |
| `pau-es` | Calculadora de nota PAU | `1200` | https://solvemis.com/es-es/calculadora-nota-pau/ |
| `timecard` | Calculadora de horas trabajadas | `1200` | https://solvemis.com/es-es/calculadora-horas-trabajadas/ |
| `break-even` | Calculadora del punto de equilibrio | `1200` | https://solvemis.com/es-es/calculadora-punto-de-equilibrio/ |
| `qr` | Generador de códigos QR | `920` | https://solvemis.com/es-es/generador-codigo-qr/ |
| `password-generator` | Generador de contraseñas | `580` | https://solvemis.com/es-es/generador-de-contrasenas/ |
| `subnet` | Calculadora de subredes IP | `1040` | https://solvemis.com/es-es/calculadora-subredes/ |
| `trip-cost` | Calcular el coste de un viaje en coche | `1200` | https://solvemis.com/es-es/calcular-coste-viaje-coche/ |
| `trip-budget` | Calculadora de presupuesto de viaje | `1200` | https://solvemis.com/es-es/calculadora-presupuesto-viaje/ |
| `name-katakana` | Tu nombre en japonés | `760` | https://solvemis.com/es-es/mi-nombre-en-japones/ |
| `name-hangul` | Tu nombre en coreano | `760` | https://solvemis.com/es-es/mi-nombre-en-coreano/ |
<!-- END_CATALOG -->
---

## Componentes y ejemplos listos para copiar

- **Generador interactivo en vivo (GitHub Pages):** https://nuixalor.github.io/solvemis-embed/?lang=es (admite enlaces preconfigurados como `?tool=projector-distance&locale=es-es`; código en [`docs/index.html`](docs/index.html))
- **Bloques para WordPress (Gutenberg):** [`examples/wordpress/snippets.html`](examples/wordpress/snippets.html)
- **Web Component sin dependencias (`<solvemis-calculator>`):** [`src/solvemis-embed.js`](src/solvemis-embed.js)
- **Componente React / Next.js:** [`examples/react/SolvemisEmbed.tsx`](examples/react/SolvemisEmbed.tsx)
- **Componente Astro (0 kB JS):** [`examples/astro/SolvemisEmbed.astro`](examples/astro/SolvemisEmbed.astro)
- **Catálogo JSON y helper ESM/TypeScript:** [`catalog.json`](catalog.json), [`src/index.mjs`](src/index.mjs), [`src/index.d.ts`](src/index.d.ts)

## Condiciones de uso y licencia

- Inserción gratuita en webs personales, blogs, centros educativos y medios comerciales.
- Si mantienes la línea de crédito bajo la calculadora, usa simplemente el nombre de marca **Solvemis** en el enlace.
- Aviso legal y condiciones: https://solvemis.com/es-es/legal/aviso-legal/ · Licencia del repositorio: [MIT](LICENSE).
