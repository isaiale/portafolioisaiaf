import React from "react";
import SocialIcon from "./SocialIcon";
import portfolioData from "../data/portfolio.json";

const perfil = portfolioData?.perfil ?? {};
const contacto = perfil.contacto ?? {};

// Saca el usuario de una URL: "https://linkedin.com/in/usuario" -> "usuario"
const getUser = (url = "") => url.replace(/\/+$/, "").split("/").pop();

const socialLinks = [
  contacto.linkedin && { platform: "linkedin", user: getUser(contacto.linkedin) },
  contacto.github && { platform: "github", user: getUser(contacto.github) },
].filter(Boolean);

const quickLinks = [
  { href: "#hero", label: "Inicio" },
  { href: "#projects", label: "Proyectos" },
  { href: "#experience", label: "Experiencia" },
  { href: "#about", label: "Sobre Mí" },
];

const Footer = () => {
  return (
    <footer className="bg-text text-surface py-10 border-t border-border/20">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8 px-6">
        {/* Redes Sociales */}
        {socialLinks.length > 0 && (
          <div className="w-full md:w-1/3 text-center md:text-left">
            <h3 className="font-heading text-lg font-semibold mb-4">Sígueme en</h3>
            <div className="flex justify-center md:justify-start gap-4">
              {socialLinks.map((social) => (
                <SocialIcon
                  key={social.platform}
                  platform={social.platform}
                  user={social.user}
                />
              ))}
            </div>
          </div>
        )}

        {/* Contacto */}
        <div className="w-full md:w-1/3 text-center">
          <h3 className="font-heading text-lg font-semibold mb-4">Contacto</h3>
          <div className="flex flex-col items-center gap-2">
            {contacto.email && (
              <div className="flex items-center">
                <i className="fas fa-envelope mr-2 text-primary" />
                <a
                  href={`mailto:${contacto.email}`}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  {contacto.email}
                </a>
              </div>
            )}
            {contacto.telefono && (
              <div className="flex items-center">
                <i className="fas fa-phone mr-2 text-primary" />
                <a
                  href={`tel:${contacto.telefono.replace(/\s+/g, "")}`}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  {contacto.telefono}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Enlaces rápidos */}
        <div className="w-full md:w-1/3 text-center md:text-right">
          <h3 className="font-heading text-lg font-semibold mb-4">Enlaces</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center text-surface/70 text-sm mt-8">
        © {new Date().getFullYear()} {perfil.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;