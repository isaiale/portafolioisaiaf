# Portafolio — Isai Alejandro Flores

Portafolio personal desarrollado con **React** y **Tailwind CSS**. Incluye:

- Sistema de diseño tokenizado (`src/index.css` + `tailwind.config.js`).
- Fuente única de contenido en `src/data/portfolio.json`.
- Generación de CV en PDF bajo demanda con `@react-pdf/renderer`.
- Asistente local basado en palabras clave (`Chatbot`).

## Características

- **Sistema de diseño unificado**: variables CSS en `src/index.css` mapeadas a utilidades de Tailwind (`bg`, `surface`, `surface-muted`, `border`, `text`, `text-muted`, `primary`, `secondary`, `highlight` y `font-heading`).
- **Contenido centralizado**: `Navbar`, `HeroSection`, `Projects`, `ExperienceSection`, `AboutPage`, `Education`, `Footer` y `Chatbot` se alimentan desde `src/data/portfolio.json`. Para agregar información, basta con editar ese archivo.
- **CV en PDF generado en el cliente**: la descarga usa `@react-pdf/renderer` y la plantilla `CVDocument.jsx` (formato Harvard de una columna), invocada desde `Button.jsx` con `downloadUrl={true}`. El PDF se arma con los datos del JSON; las secciones vacías no se muestran.
- **Asistente interactivo**: `Chatbot` con normalización de texto (sin acentos ni mayúsculas) y coincidencia de palabras completas sobre perfil, stack, proyectos, experiencia, estudios, idiomas y contacto. Su base de conocimiento se genera desde el JSON.
- **Ordenamiento y validación de enlaces**: `Projects` prioriza los proyectos con `destacado: true` y solo admite URLs de demo o código con rutas relativas seguras o protocolos `http`/`https`.

## Estructura del proyecto

```text
src/
├── assets/
│   └── images/
│       ├── chatbot.png
│       └── DevIsai.png
├── components/
│   ├── Button.jsx
│   ├── Chatbot.jsx
│   ├── CVDocument.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   ├── LanguageSkill.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── SkillTag.jsx
│   ├── SocialIcon.jsx
│   ├── TypingText.jsx
│   └── Xperience.jsx
├── data/
│   └── portfolio.json
├── pages/
│   ├── AboutPage.jsx
│   └── HeroSection.jsx
├── styles/
│   └── chatbots.css
├── App.css
├── App.jsx
└── index.css
```

## Requisitos previos

- Node.js (se recomienda la versión LTS) y npm.


## Instalación y desarrollo local

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/isaiale/portafolioisaiaf.git
   cd portafolioisaiaf
   npm install
   ```

2. Completa `src/data/portfolio.json` y verifica que sea JSON válido (ver la sección siguiente).

3. Levanta el entorno de desarrollo:

   ```bash
   npm start
   ```

   > Si el proyecto usa Vite, el comando es `npm run dev`.

4. Genera el bundle de producción:

   ```bash
   npm run build
   ```

El frontend consume `src/data/portfolio.json` en tiempo de compilación, por lo que cada cambio en los datos requiere reiniciar el servidor de desarrollo o volver a ejecutar el build.

## Contenido en `portfolio.json`

| Sección | Uso | Campos principales |
|---|---|---|
| `perfil` | Hero, Sobre mí, Footer, Chatbot y encabezado del CV | `nombre`, `rol`, `resumen`, `introduccion`, `ubicacion`, `disponible`, `sitioWeb`, `contacto` (`email`, `telefono`, `github`, `linkedin`) |
| `cv` | Opciones del PDF | `maxProyectos` |
| `habilidades` | Sobre mí, Chatbot y CV | `categoria`, `items` |
| `experiencia` | Línea de tiempo y CV | `puesto`, `empresa`, `ubicacion`, `inicio`, `fin`, `periodo`, `descripcion`, `logros`, `tecnologias` |
| `proyectos` | Tarjetas de proyectos y CV | `titulo`, `descripcion`, `imagen`, `tecnologias`, `demoUrl`, `repoUrl`, `destacado` |
| `educacion` | Estudios y CV | `institucion`, `titulo`, `ubicacion`, `inicio`, `fin`, `periodo`, `descripcion`, `promedio`, `honores`, `materiasRelevantes` |
| `idiomas` | Sobre mí, Chatbot y CV | `language`, `percentage`, `nivel` |
| `metodologias`, `herramientas` | Chatbot y CV | Listas de texto |
| `certificaciones`, `reconocimientos`, `actividades`, `intereses` | Solo CV | Opcionales; si están vacías no se muestran |

Recomendaciones al editar el JSON:

- Cierra todas las comillas y elimina las comas finales.
- Usa URLs completas (`https://...`) en `contacto`, `demoUrl` y `repoUrl`.
- `percentage` debe ser numérico y cada habilidad debe tener `categoria`.
- Escribe `inicio` y `fin` en formato `"AAAA-MM"` (o solo `"AAAA"`). Usa `"fin": "actual"` para un empleo vigente.

## Despliegue

**Frontend (Vercel / GitHub Pages)**: publica el directorio de salida generado por `npm run build` y verifica que las rutas de imágenes en `portfolio.json` resuelvan desde `/` o por HTTPS.

**Caché con Redis (opcional)**: configura las credenciales de tu instancia como variables de entorno en el servicio donde corra `utils/cache.js` y no las incluyas en el repositorio.