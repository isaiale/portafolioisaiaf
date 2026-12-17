import React from "react";
import portfolioData from "../data/portfolio.json";

const experiencias = Array.isArray(portfolioData?.experiencia)
  ? portfolioData.experiencia
  : [];

export const ExperienceSection = () => {
  if (experiencias.length === 0) return null;

  return (
    <section
      id="experience"
      className="w-full max-w-5xl mx-auto mt-16 pt-12 border-t border-border/60 scroll-mt-20"
    >
      <h2 className="font-heading text-3xl font-bold text-center text-text mb-10">
        Mi Experiencia
      </h2>

      <div className="relative border-l-2 border-primary ml-3 sm:ml-6 space-y-8">
        {experiencias.map((exp, index) => (
          <article
            key={exp.id || `${exp.empresa}-${index}`}
            className="relative pl-6 sm:pl-8"
          >
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-primary ring-4 ring-bg" />

            <div className="bg-surface rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 border border-border/60">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <div>
                  <h3 className="font-heading text-lg font-bold text-text">
                    {exp.puesto}
                  </h3>
                  <p className="text-sm font-semibold text-primary">
                    {exp.empresa}
                    {exp.ubicacion ? ` · ${exp.ubicacion}` : ""}
                  </p>
                </div>

                {exp.periodo && (
                  <span className="inline-block w-fit rounded-full bg-primary/10 text-primary border border-primary/30 px-3 py-1 text-xs font-medium">
                    {exp.periodo}
                  </span>
                )}
              </div>

              {exp.descripcion && (
                <p className="text-sm text-text-muted leading-relaxed mb-3">
                  {exp.descripcion}
                </p>
              )}

              {Array.isArray(exp.logros) && exp.logros.length > 0 && (
                <ul className="list-disc pl-5 text-xs sm:text-sm text-text-muted space-y-1 mb-3">
                  {exp.logros.map((logro, idx) => (
                    <li key={idx}>{logro}</li>
                  ))}
                </ul>
              )}

              {Array.isArray(exp.tecnologias) && exp.tecnologias.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tecnologias.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="bg-surface-muted text-text text-xs font-medium px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};