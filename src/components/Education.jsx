import React from "react";

const Education = ({ items = [] }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section id="education" className="pt-4 scroll-mt-20">
      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center text-text mb-8">
        Mis Estudios
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((edu, index) => (
          <article
            key={edu.id || `${edu.institucion}-${index}`}
            className="bg-surface p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-border/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="font-heading text-lg font-semibold text-text">
                  {edu.institucion}
                </h3>
                {edu.periodo && (
                  <span className="text-text-muted text-xs font-medium">
                    {edu.periodo}
                  </span>
                )}
              </div>

              <p className="text-primary text-sm font-medium mb-1">
                {edu.titulo}
              </p>

              {edu.ubicacion && (
                <p className="text-text-muted/80 text-xs mb-3">
                  {edu.ubicacion}
                </p>
              )}
            </div>

            {edu.descripcion && (
              <p className="text-text-muted text-sm leading-relaxed">
                {edu.descripcion}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Education;