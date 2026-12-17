import React from "react";
import portfolioData from "../data/portfolio.json";

// Los destacados primero, respetando el orden original en los demás
const proyectos = Array.isArray(portfolioData?.proyectos)
  ? [...portfolioData.proyectos].sort(
      (a, b) => Number(!!b.destacado) - Number(!!a.destacado)
    )
  : [];

const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" fill="#4b5563" font-family="sans-serif" font-size="16" text-anchor="middle" dy=".3em">Sin imagen</text></svg>`
  );

const isSafeUrl = (url = "") => {
  if (!url) return false;
  if (url.startsWith("/")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

/* ---------- Colores por tecnología ---------- */

// El orden importa: las claves más específicas van primero
// ("react native" antes de "react", "javascript" antes de "java").
const TECH_COLORS = [
  ["typescript", "#3178c6"],
  ["javascript", "#f7df1e"],
  ["react native", "#149eca"],
  ["react", "#149eca"],
  ["angular", "#dd0031"],
  ["tailwind", "#06b6d4"],
  ["node", "#5fa04e"],
  ["express", "#6b7280"],
  ["mongo", "#47a248"],
  ["redis", "#dc382d"],
  ["postgres", "#336791"],
  ["sql server", "#cc2927"],
  ["mercado pago", "#009ee3"],
  ["stripe", "#635bff"],
  ["socket", "#4b5563"],
  ["flutter", "#02569b"],
  ["dart", "#0175c2"],
  ["firebase", "#ffa000"],
  [".net", "#512bd4"],
  ["php", "#777bb4"],
  ["spring", "#6db33f"],
  ["java", "#e76f00"],
  ["docker", "#2496ed"],
];

const FALLBACK_COLOR = "var(--color-primary)";

const getTechColor = (tech = "") => {
  const name = String(tech).toLowerCase();
  const match = TECH_COLORS.find(([key]) => name.includes(key));
  return match ? match[1] : FALLBACK_COLOR;
};

const TechChip = ({ tech }) => (
  <span className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text transition-colors duration-200 hover:border-primary/50 hover:bg-primary/10">
    <span
      aria-hidden="true"
      className="h-2 w-2 shrink-0 rounded-full ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-125"
      style={{ backgroundColor: getTechColor(tech) }}
    />
    {tech}
  </span>
);

/* ---------- Componente ---------- */

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-bg py-12 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <h1 className="font-heading text-3xl font-bold text-center text-text mb-8">
          Mis Proyectos
        </h1>

        {proyectos.length === 0 ? (
          <p className="text-center text-text-muted">
            Aún no hay proyectos para mostrar.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectos.map((project, index) => {
              const tecnologias = Array.isArray(project.tecnologias)
                ? project.tecnologias
                : [];
              const safeDemoUrl = isSafeUrl(project.demoUrl) ? project.demoUrl : "";
              const safeRepoUrl = isSafeUrl(project.repoUrl) ? project.repoUrl : "";

              return (
                <article
                  key={project.id || `${project.titulo}-${index}`}
                  className="flex flex-col justify-between bg-surface rounded-lg shadow-lg border border-border/60 overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div>
                    <div className="relative">
                      <img
                        src={project.imagen || PLACEHOLDER_IMG}
                        alt={project.titulo}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = PLACEHOLDER_IMG;
                        }}
                        className="w-full h-48 object-cover bg-surface-muted"
                      />
                      {project.destacado && (
                        <span className="absolute top-2 left-2 bg-primary text-surface text-xs font-semibold px-2.5 py-1 rounded shadow-sm">
                          ★ Destacado
                        </span>
                      )}
                    </div>

                    <div className="p-4">
                      <h2 className="font-heading text-xl font-semibold text-text mb-2">
                        {project.titulo}
                      </h2>
                      <p className="text-text-muted text-sm leading-relaxed mb-4">
                        {project.descripcion}
                      </p>

                      {tecnologias.length > 0 && (
                        <ul
                          className="flex flex-wrap gap-2"
                          aria-label="Tecnologías utilizadas"
                        >
                          {tecnologias.map((tech, techIndex) => (
                            <li key={`${tech}-${techIndex}`}>
                              <TechChip tech={tech} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {(safeDemoUrl || safeRepoUrl) && (
                    <div className="px-4 pb-4 pt-2 flex gap-4 border-t border-border/40">
                      {safeDemoUrl && (
                        <a
                          href={safeDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary font-medium hover:underline text-sm"
                        >
                          Ver Demo →
                        </a>
                      )}
                      {safeRepoUrl && (
                        <a
                          href={safeRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-muted hover:text-text font-medium hover:underline text-sm"
                        >
                          Código →
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;