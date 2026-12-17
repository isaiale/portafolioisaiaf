import React from "react";
import SkillTag from "../components/SkillTag";
import Button from "../components/Button";
import LanguageSkill from "../components/LanguageSkill";
import Education from "../components/Education";
import portfolioData from "../data/portfolio.json";

const perfil = portfolioData?.perfil ?? {};
const habilidades = Array.isArray(portfolioData?.habilidades)
  ? portfolioData.habilidades
  : [];
const idiomas = Array.isArray(portfolioData?.idiomas)
  ? portfolioData.idiomas
  : [];
const educacion = Array.isArray(portfolioData?.educacion)
  ? portfolioData.educacion
  : [];

const AboutPage = () => {
  return (
    <section
      id="about"
      className="bg-bg text-text min-h-screen py-12 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Encabezado de sección */}
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text">
            Sobre Mí
          </h1>
          {perfil.rol && (
            <p className="text-primary font-medium mt-2">{perfil.rol}</p>
          )}
        </header>

        {/* Bloque principal: Perfil/Idiomas (izq) + Habilidades (der) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-6">
            {/* Introducción */}
            <article className="bg-surface rounded-xl shadow-md p-6 border border-border/60">
              <h2 className="font-heading text-xl font-semibold text-text mb-3">
                Mi Introducción
              </h2>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6">
                {perfil.introduccion || perfil.resumen}
              </p>
              <Button
                iconClass="fa-solid fa-download"
                variant="blue"
                downloadUrl={true}
              />
            </article>

            {/* Idiomas */}
            {idiomas.length > 0 && (
              <article className="bg-surface rounded-xl shadow-md p-6 border border-border/60">
                <h2 className="font-heading text-xl font-semibold text-text mb-4">
                  Idiomas
                </h2>
                <div className="flex flex-wrap gap-4">
                  {idiomas.map((lang, idx) => (
                    <LanguageSkill
                      key={lang.language || `lang-${idx}`}
                      language={lang.language}
                      percentage={lang.percentage}
                    />
                  ))}
                </div>
              </article>
            )}
          </div>

          {/* Habilidades */}
          {habilidades.length > 0 && (
            <div className="lg:col-span-8 bg-surface rounded-xl shadow-md p-6 border border-border/60">
              <h2 className="font-heading text-xl font-semibold text-text mb-5">
                Habilidades Técnicas
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {habilidades.map((grupo, idx) => (
                  <div
                    key={grupo.categoria || `cat-${idx}`}
                    className="rounded-lg bg-bg/60 border border-border/50 p-4"
                  >
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                      {grupo.categoria}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(grupo.items ?? []).map((skill) => (
                        <SkillTag key={skill} skill={skill} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Educación */}
        <Education items={educacion} />
      </div>
    </section>
  );
};

export default AboutPage;