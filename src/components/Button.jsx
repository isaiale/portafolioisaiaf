import React from "react";
import PropTypes from "prop-types";
import portfolioData from "../data/portfolio.json";

const Button = ({
  text,
  iconClass,
  variant = "default",
  className = "",
  onClick = () => { },
  downloadUrl = null,
}) => {
  const [loading, setLoading] = React.useState(false);

  const variantStyles = {
    default:
      "bg-transparent text-text border border-border hover:bg-surface-muted",
    blue:
      "bg-surface border border-border text-text hover:bg-primary hover:border-primary hover:text-surface",
    purple:
      "bg-secondary text-surface hover:bg-secondary-hover",
  };

  const handleDownload = async () => {
    try {
      setLoading(true);

      const [{ pdf }, { default: CVDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./CVDocument"),
      ]);

      const blob = await pdf(<CVDocument data={portfolioData} />).toBlob();
      const url = URL.createObjectURL(blob);

      const nombre = (portfolioData?.perfil?.nombre ?? "CV").replace(/\s+/g, "-");
      const a = document.createElement("a");
      a.href = url;
      a.download = `CV-${nombre}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Error al generar el CV:", error);
      alert("No se pudo generar el CV. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  if (downloadUrl) {
    return (
      <button
        type="button"
        className={`flex items-center justify-center px-4 py-2 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${variantStyles[variant] || variantStyles.default} ${className}`}
        onClick={handleDownload}
        disabled={loading}
      >
        <i className={iconClass || "fa-solid fa-download"} />
        <span className="ml-2">
          {loading ? "Generando CV..." : text || "Descargar CV"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`flex items-center px-4 py-2 rounded-lg transition duration-200 ${variantStyles[variant] || variantStyles.default} ${className}`}
      onClick={onClick}
    >
      {text && <span>{text}</span>}
      {iconClass && <i className={`${iconClass} ${text ? "ml-2" : ""}`} />}
    </button>
  );
};

Button.propTypes = {
  text: PropTypes.string,
  iconClass: PropTypes.string,
  variant: PropTypes.oneOf(["default", "blue", "purple"]),
  className: PropTypes.string,
  onClick: PropTypes.func,
  downloadUrl: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
};

export default Button;