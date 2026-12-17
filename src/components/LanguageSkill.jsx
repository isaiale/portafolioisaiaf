import React from "react";
import PropTypes from "prop-types";

const LanguageSkill = ({ language, percentage = 0 }) => {
  return (
    <div className="w-full mb-4">
      {/* Nombre del idioma y porcentaje */}
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-text">{language}</span>
        <span className="text-sm font-medium text-text-muted">
          {percentage}%
        </span>
      </div>

      {/* Barra de progreso */}
      <div className="w-full bg-surface-muted rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-primary h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
      </div>
    </div>
  );
};

LanguageSkill.propTypes = {
  language: PropTypes.string.isRequired,
  percentage: PropTypes.number,
};

export default LanguageSkill;