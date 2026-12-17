import React from "react";
import PropTypes from "prop-types";

const SocialIcon = ({ platform, user }) => {
  // Mapear los íconos y URLs base a las plataformas
  const platforms = {
    facebook: {
      icon: "fa-brands fa-facebook",
      baseUrl: "https://facebook.com/",
    },
    instagram: {
      icon: "fa-brands fa-instagram",
      baseUrl: "https://instagram.com/",
    },
    whatsapp: {
      icon: "fa-brands fa-whatsapp",
      baseUrl: "https://wa.me/",
    },
    tiktok: {
      icon: "fa-brands fa-tiktok",
      baseUrl: "https://tiktok.com/@",
    },
    linkedin: {
      icon: "fa-brands fa-linkedin",
      baseUrl: "https://linkedin.com/in/",
    },
    github: {
      icon: "fa-brands fa-github",
      baseUrl: "https://github.com/",
    },
  };

  // Obtener los datos correspondientes a la plataforma
  const platformData = platforms[platform] || {
    icon: "fa-solid fa-globe",
    baseUrl: "#",
  };

  // Construir la URL completa
  const url = `${platformData.baseUrl}${user}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${platform} de ${user}`}
      className="group bg-surface-muted hover:bg-primary p-3 rounded-full shadow transition duration-200 inline-flex items-center justify-center"
    >
      <i
        className={`${platformData.icon} text-center text-text group-hover:text-surface transition duration-200 leading-none`}
        style={{ fontSize: "24px", width: "24px", height: "24px" }}
      />
    </a>
  );
};

SocialIcon.propTypes = {
  platform: PropTypes.oneOf([
    "facebook",
    "instagram",
    "whatsapp",
    "tiktok",
    "linkedin",
    "github",
  ]).isRequired,
  user: PropTypes.string.isRequired,
};

export default SocialIcon;