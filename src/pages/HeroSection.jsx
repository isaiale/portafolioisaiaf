import React from "react";
import TypingText from "../components/TypingText";
import Button from "../components/Button";
import imagen from "../assets/images/DevIsai.png";
import SocialIcon from "../components/SocialIcon";
import portfolioData from "../data/portfolio.json";

export const resolveBaseUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const base = "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, "");
  const relativeUrl = `${normalizedBase}${normalizedPath}`;

  if (typeof window !== "undefined" && window.location?.origin) {
    return new URL(relativeUrl, window.location.origin).toString();
  }

  return relativeUrl;
};

const extractHandle = (url, fallback) => {
  if (!url) return fallback;
  const cleaned = url.replace(/\/+$/, "");
  const parts = cleaned.split("/");
  return parts[parts.length - 1] || fallback;
};

const HeroSection = () => {
  const { perfil, rolesHero } = portfolioData;

  const texts =
    Array.isArray(rolesHero) && rolesHero.length > 0
      ? rolesHero
      : [
        perfil?.rol || "Ingeniero de Software",
        "Desarrollador FrontEnd",
        "Desarrollador BackEnd",
      ];

  const linkedinUser = extractHandle(perfil?.contacto?.linkedin);
  const githubUser = extractHandle(perfil?.contacto?.github);

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-bg min-h-screen flex flex-col justify-center items-center px-6 sm:px-10 py-12 md:py-16">
      {/* Contenedor principal centrado */}
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-14">
        {/* Columna derecha (imagen) */}
        <div className="relative order-1 mt-8 md:order-2 shrink-0 flex items-center justify-center">
          <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 bg-primary rounded-full overflow-hidden shadow-lg ring-4 ring-surface">
            <img
              src={perfil?.url_perfil_img || imagen}
              alt={perfil?.nombre || "Foto de perfil"}
              className="object-cover w-full h-full bg-surface-muted"
            />
          </div>
        </div>

        {/* Columna izquierda (texto e información) */}
        <div className="w-full min-w-0 flex-1 max-w-2xl text-center md:text-left flex flex-col items-center md:items-start order-2 md:order-1">
          {/* Etiqueta superior */}
          <span className="inline-block bg-highlight text-highlight-text px-4 py-1 rounded-full text-sm font-medium mb-4">
            {perfil?.nombre || "Isai Flores"}
          </span>

          {/* Título */}
          <h1 className="w-full font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text leading-tight mb-4">
            Soy{" "}
            <TypingText
              className="inline text-primary"
              texts={texts}
              typingSpeed={100}
              pauseTime={1500}
            />
          </h1>

          {/* Descripción */}
          <p className="text-text-muted text-sm sm:text-base leading-relaxed max-w-xl mb-6">
            {perfil?.resumen}
          </p>

          {/* Botones */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 w-full">
            <Button
              text="Ver proyectos"
              variant="purple"
              onClick={handleScrollToProjects}
            />
            <Button
              variant="blue"
              downloadUrl={true}
            />
          </div>
        </div>
      </div>

      {/* Íconos sociales centrados */}
      <div className="w-full max-w-6xl mx-auto flex justify-center items-center gap-6 mt-10">
        {perfil?.contacto?.linkedin && (
          <SocialIcon platform="linkedin" user={linkedinUser} />
        )}
        {perfil?.contacto?.github && (
          <SocialIcon platform="github" user={githubUser} />
        )}
      </div>
    </section>
  );
};

export default HeroSection;