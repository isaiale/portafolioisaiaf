import React from "react";
import Button from "./Button";
import portfolioData from "../data/portfolio.json";

const NAV_LINKS = [
  { href: "#hero", label: "Inicio" },
  { href: "#projects", label: "Proyectos" },
  { href: "#experience", label: "Experiencia" },
  { href: "#about", label: "Sobre Mí" },
  { href: "#contact", label: "Contacto" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const perfil = portfolioData?.perfil;
  const brandName = perfil?.nombre || "Isai Flores";

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-surface/95 backdrop-blur-md shadow-sm border-b border-border/60 fixed top-0 left-0 w-full z-50">
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between px-6 py-3.5">
        {/* Logo */}
        <a
          href="#hero"
          onClick={closeMenu}
          className="flex items-center space-x-1.5 shrink-0 focus:outline-none"
        >
          <span className="text-primary font-heading font-bold text-xl tracking-tight">
            {brandName}
          </span>
          <span className="w-2 h-2 bg-primary rounded-full" />
        </a>

        {/* Hamburger Menu for Mobile */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={toggleMenu}
            className="p-2 rounded-lg text-text hover:bg-surface-muted focus:outline-none transition duration-200"
            aria-label="Abrir o cerrar menú de navegación"
            aria-expanded={isMenuOpen}
          >
            <i className={`${isMenuOpen ? "fa fa-times" : "fa fa-bars"} text-xl`} />
          </button>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center space-x-8 text-text-muted font-medium text-sm lg:text-base">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-primary transition duration-200 py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Download CV Button */}
        <div className="hidden md:flex items-center shrink-0">
          <Button
            iconClass="fa-solid fa-download"
            variant="blue"
            downloadUrl={true}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border/60 shadow-md">
          <ul className="flex flex-col space-y-3 text-text-muted font-medium px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1.5 hover:text-primary transition duration-200"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-border/60">
              <Button
                iconClass="fa-solid fa-download"
                variant="blue"
                downloadUrl={true}
                onClick={closeMenu}
              />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;