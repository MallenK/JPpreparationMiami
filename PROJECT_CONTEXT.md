# Contexto del proyecto — JCR Elite / JP Preparation Miami

> Documento vivo. Recoge el estado del negocio y de la web en el momento de
> iniciar la ronda de cambios de 2026-07-15 (multi-idioma, equipo, torneos,
> galería, servicios). Actualizar cuando cambien datos reales.

## 1. Negocio

- **Marca en Miami:** JCR Elite (tagline actual: "Soccer Training Miami").
  El repo/proyecto se llama `JPpreparationMiami` porque es la expansión a
  Miami de la academia **JP Preparation**, con sede en Sant Vicenç dels
  Horts, Barcelona (España). Sitio de la academia matriz: **jppreparation.com**.
- **Fundadores / dueños de la academia (Miami):** Joel Paredes, Rubén
  Romera y Albert Cazorla (Albert Miquel Cazorla Fernández, "Cazorla"/
  "Cazo"). Las biografías reales de Rubén y Albert las facilitó el
  cliente el 2026-07-19 y ya están en `src/i18n/es.ts` / `en.ts`. La
  bio de Joel sigue siendo provisional (inventada), pendiente de que el
  cliente la confirme.
- **Metodología:** heredada directamente de JP Preparation Barcelona.
  Se debe comunicar que el cuerpo técnico ha trabajado en las **canteras
  de los mejores equipos** (mensaje añadido a petición del cliente; de
  momento en términos genéricos, sin nombrar clubes concretos, hasta que
  el cliente confirme qué clubes se pueden citar por nombre).
- **Responsable de videoanálisis:** Marina (mencionada específicamente en
  el pack Élite, que incluye videoanálisis durante 1 mes). Probablemente
  es la misma **Marina Rodríguez Acedo** de la sección de Equipo
  especializado (psicóloga del deporte) — el cliente solo dio el nombre
  de pila en los Programas; falta confirmarlo explícitamente.
- **Equipo especializado (colaboradores, no fundadores):** Marina
  Rodríguez Acedo (Psicóloga del Deporte, fundadora de Actitude
  Psicología, Barcelona) y Jaume Escala Arnau (ex-futbolista
  profesional, Máster en Psicología del Deporte y Coaching Deportivo).
  Bios reales facilitadas por el cliente el 2026-07-20/21, ya en
  `src/i18n/es.ts` / `en.ts` (`equipo.collaborators`). Se muestran en
  una sección aparte de `/equipo`, debajo de los 3 fundadores. Sin
  fotos todavía — su modal no muestra slider de imágenes hasta que se
  suban (mismo mecanismo que Joel: array vacío en `COLLAB_PHOTOS` en
  `Equipo.tsx`).
- **Ubicación Miami:** aún sin instalación fija confirmada ("por
  confirmar" en Contacto/Footer).
- **Instagram:** @jcrelite.miami (marcado como "próximamente" — perfil no
  confirmado activo). WhatsApp: "próximamente".
- **Torneos/estancias (stages):** JP Preparation organiza torneos y
  estancias ("stages") en España. La web necesita una página dedicada;
  el contenido concreto (fechas, sedes, categorías) aún no lo ha dado el
  cliente — se ha maquetado con datos de ejemplo, a corregir.

## 2. Servicios y precios (facilitados por el cliente, 2026-07-15)

Todo en USD. Los packs "individuales" son sesiones 1-a-1; Duo y Grupal son
formatos aparte.

### Individual — 3 packs
- **Pack Básico** — $120 + matrícula $100 (pago único) + pack de ropa
  incluido. 4 entrenamientos por semana.
- **Pack Pro** — 8 entrenamientos en 2 semanas + todo lo del Pack Básico
  (matrícula + pack de ropa) + psicólogo deportivo (precio a consultar) +
  preparador físico + nutrición. Precio: a consultar (no facilitado).
- **Pack Élite** — 8 entrenamientos en 2 semanas + todo lo del Pack Pro +
  videoanálisis durante 1 mes (a cargo de Marina). Precio: a consultar (no
  facilitado).

### Session Duo
- $640 en total por 4 entrenamientos en 1 semana (sesión para 2
  jugadores/as entrenando juntos).

### Session Grupal
- De 4 a 6 jugadores/as. $260 por jugador/a — 4 sesiones.

> Cada servicio debe mostrarse con detalle completo dentro de un **modal**
> (no solo en la tarjeta resumen).

## 3. Alcance de esta ronda de cambios (petición del cliente)

1. **Multi-idioma ES/EN**, selector con banderas y texto en el navbar.
2. **Página de Equipo** con Joel Paredes, Rubén y Albert — historial de
   cada uno (inventado de momento) visible en un **modal** por persona.
3. Mensaje explícito de que se trabaja con las **canteras de los mejores
   equipos**.
4. Mención de la **sede de Barcelona** (academia JP Preparation) con
   enlace a **jppreparation.com**.
5. **Página de Torneos** — información de torneos/stages en España bajo
   JP Preparation.
6. **Página de Galería** de imágenes.
7. **Servicios/Programas** con el detalle de precios de la sección 2,
   cada uno con modal de detalle.

## 4. Stack técnico

- Vite 8 + React 19 + TypeScript + `react-router-dom` 7 (`HashRouter`,
  necesario porque se despliega en GitHub Pages sin config de rewrites).
- Sin librería de UI ni CSS framework: estilos inline + clases utilitarias
  puntuales en `src/styles/base.css`, tokens de diseño en
  `src/styles/tokens.css` (paleta negro/rosa/cian del escudo, tipografías
  Oswald/Anton/Inter).
- Iconos: `lucide-react` + un set propio mínimo en
  `src/components/navigation/icons.tsx`.
- Lint: `oxlint`. Sin librería de i18n instalada — antes de esta ronda no
  existía sistema de idiomas (implementado como contexto React propio,
  sin dependencias nuevas, para mantener el enfoque minimalista del repo).
- Deploy: `npm run deploy` → `gh-pages -d dist`. `vite.config.ts` usa
  `base: '/JPpreparationMiami/'`. Remote: `https://github.com/MallenK/JPpreparationMiami`.

## 5. Estructura antes de esta ronda

```
src/
  App.tsx                  # rutas + nav links (Inicio, Programas, Equipo) + Header/Footer
  pages/
    Home.tsx                # hero, marquee, founders, stats, services, skills, roadmap, gallery, CTA
    Programas.tsx            # Individual/Grupal genérico, precios "Consultar"
    Equipo.tsx                # roles genéricos (sin nombres reales todavía)
    Contacto.tsx              # formulario + info (ubicación TBD)
  components/
    core/ (Badge, Button, GlassCard)
    navigation/ (Header, Footer, icons)
    sections/ (SectionHeader, SkillCard, StatItem)
  styles/ (tokens.css, base.css, fonts.css)
  assets/ (logo, fotos de entrenamiento genéricas — no son sesiones reales en Miami)
```

## 6. Contenido inventado / pendiente de validar con el cliente

- Biografía de Joel Paredes (texto de relleno; las de Rubén Romera y
  Albert Cazorla ya son reales, facilitadas por el cliente 2026-07-19).
- Fotos de Joel Paredes: aún no las tenemos, así que su slider dentro
  del modal reutiliza dos fotos de stock de entrenamiento genéricas
  (`training-06-hero.jpg`, `training-01.jpg`) como placeholder. Rubén y
  Albert ya tienen fotos reales subidas por el cliente en
  `public/team/` (`ruben1-3.jpeg`, `albert1-2.jpeg`), 2026-07-20.
- Nombres de clubes cuyas canteras se citan (de momento mensaje genérico).
- Datos concretos de torneos/stages (fechas, sedes, categorías, precios).
- Imágenes de galería: se reutilizan las fotos de entrenamiento genéricas
  ya presentes en `src/assets/photography/` (no son sesiones reales de
  Miami todavía).
- Traducciones EN: revisar tono/naturalidad con hablante nativo antes de
  publicar en producción.

## 7. Convención del repo (heredada de comentarios previos en el código)

Los ficheros de página llevan una cabecera de comentario indicando qué
contenido es real vs. provisional/inventado (ver `Equipo.tsx`,
`Contacto.tsx` originales). Se mantiene esa convención al añadir contenido
inventado en esta ronda.
