import React, { useState, useEffect, useRef, useMemo } from "react";
import chatbots from "../assets/images/chatbot.png";
import "../styles/chatbots.css";
import portfolioData from "../data/portfolio.json";

const perfil = portfolioData?.perfil ?? {};
const contacto = perfil.contacto ?? {};
const habilidades = Array.isArray(portfolioData?.habilidades) ? portfolioData.habilidades : [];
const proyectos = Array.isArray(portfolioData?.proyectos) ? portfolioData.proyectos : [];
const experiencia = Array.isArray(portfolioData?.experiencia) ? portfolioData.experiencia : [];
const educacion = Array.isArray(portfolioData?.educacion) ? portfolioData.educacion : [];
const idiomas = Array.isArray(portfolioData?.idiomas) ? portfolioData.idiomas : [];
const metodologias = Array.isArray(portfolioData?.metodologias) ? portfolioData.metodologias : [];
const herramientas = Array.isArray(portfolioData?.herramientas) ? portfolioData.herramientas : [];

// Quita acentos y pasa a minúsculas para comparar
const normalize = (text = "") =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Busca una categoría de habilidades por nombre parcial
const getSkills = (nombre) =>
  habilidades.find((h) => normalize(h.categoria).includes(normalize(nombre)))?.items ?? [];

const list = (arr) => arr.join(", ");

const buildKnowledgeBase = () => {
  const kb = [];

  kb.push({
    keywords: ["hola", "buenas", "buenos", "saludos", "hey"],
    answer: "¡Hola! ¿En qué puedo ayudarte? Pregúntame por mis proyectos, habilidades, experiencia o cómo contactarme.",
  });

  kb.push({
    keywords: ["quien eres", "quien es", "nombre", "llamas", "presentate"],
    answer: `Soy ${perfil.nombre}, ${perfil.rol}. ${perfil.resumen ?? ""}`.trim(),
  });

  const frontend = getSkills("frontend");
  if (frontend.length) {
    kb.push({
      keywords: ["frontend", "front end", "interfaz", "react", "angular"],
      answer: `En frontend trabajo con ${list(frontend)}.`,
    });
  }

  const backend = getSkills("backend");
  if (backend.length) {
    kb.push({
      keywords: ["backend", "back end", "servidor", "api", "node", ".net"],
      answer: `En backend trabajo con ${list(backend)}.`,
    });
  }

  const datos = getSkills("bases de datos");
  if (datos.length) {
    kb.push({
      keywords: ["base de datos", "bases de datos", "database", "sql", "mongo", "postgres", "redis"],
      answer: `En bases de datos y caché uso ${list(datos)}.`,
    });
  }

  const devops = getSkills("testing");
  if (devops.length) {
    kb.push({
      keywords: ["testing", "pruebas", "devops", "docker", "git", "deploy", "despliegue"],
      answer: `En testing y DevOps uso ${list(devops)}.`,
    });
  }

  if (habilidades.length) {
    kb.push({
      keywords: ["habilidades", "tecnologias", "lenguajes", "stack", "sabes", "dominas", "frameworks"],
      answer: habilidades.map((h) => `${h.categoria}: ${list(h.items ?? [])}`).join(" | "),
    });
  }

  if (herramientas.length) {
    kb.push({
      keywords: ["herramientas", "editor", "ide"],
      answer: `Trabajo con herramientas como ${list(herramientas)}.`,
    });
  }

  if (proyectos.length) {
    kb.push({
      keywords: ["proyectos", "proyecto", "realizado", "desarrollado", "portafolio", "portfolio"],
      answer:
        "Estos son algunos de mis proyectos: " +
        proyectos.map((p) => `${p.titulo} (${list(p.tecnologias ?? [])})`).join("; ") +
        ".",
    });
  }

  if (experiencia.length) {
    kb.push({
      keywords: ["experiencia", "trabajo", "trabajado", "empresa", "laboral", "empleo"],
      answer: experiencia
        .map((e) => `${e.puesto} en ${e.empresa} (${e.periodo}). ${e.descripcion ?? ""}`.trim())
        .join(" "),
    });
  }

  if (educacion.length) {
    kb.push({
      keywords: ["estudios", "estudiaste", "educacion", "universidad", "carrera", "titulo", "cedula"],
      answer: educacion
        .map((e) => `${e.titulo} en ${e.institucion} (${e.periodo}).`)
        .join(" "),
    });
  }

  if (idiomas.length) {
    kb.push({
      keywords: ["idiomas", "idioma", "hablas", "hablar", "ingles", "english"],
      answer:
        "Hablo " +
        idiomas.map((i) => (i.nivel ? `${i.language} (${i.nivel})` : `${i.language} (${i.percentage}%)`)).join(" e ") +
        ".",
    });
  }

  if (metodologias.length) {
    kb.push({
      keywords: ["metodologias", "metodologia", "scrum", "agil", "agiles", "xp"],
      answer: `Trabajo con metodologías ágiles como ${list(metodologias)}.`,
    });
  }

  if (perfil.ubicacion) {
    kb.push({
      keywords: ["ubicacion", "donde vives", "donde estas", "ciudad", "vives"],
      answer: `Estoy en ${perfil.ubicacion}.`,
    });
  }

  kb.push({
    keywords: ["disponible", "disponibilidad", "contratar", "contratacion", "vacante", "oportunidad"],
    answer: perfil.disponible
      ? "Sí, estoy disponible para nuevas oportunidades. Escríbeme por correo o LinkedIn."
      : "Por ahora no estoy disponible, pero puedes dejarme un mensaje.",
  });

  const contactoPartes = [
    contacto.email && `Correo: ${contacto.email}`,
    contacto.telefono && `Teléfono: ${contacto.telefono}`,
    contacto.linkedin && `LinkedIn: ${contacto.linkedin}`,
    contacto.github && `GitHub: ${contacto.github}`,
  ].filter(Boolean);

  if (contactoPartes.length) {
    kb.push({
      keywords: ["contacto", "contactarte", "contactar", "correo", "email", "telefono", "numero", "linkedin", "github"],
      answer: contactoPartes.join(" · "),
    });
  }

  kb.push({
    keywords: ["cv", "curriculum", "resume", "descargar"],
    answer: "Puedes descargar mi CV dando click en Descargar CV",
  });

  return kb;
};

const FALLBACK =
  "Lo siento, no entendí tu pregunta. Prueba con: proyectos, habilidades, experiencia, estudios, idiomas o contacto.";

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy el asistente del portafolio. Pregúntame lo que quieras.", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const knowledgeBase = useMemo(buildKnowledgeBase, []);

  const getBotResponse = (userInput) => {
    const text = ` ${normalize(userInput)} `;

    let best = null;
    let bestScore = 0;

    for (const item of knowledgeBase) {
      let score = 0;
      for (const kw of item.keywords) {
        const k = normalize(kw);
        const regex = new RegExp(`(^|[^a-z0-9])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`);
        if (regex.test(text)) score += k.length;
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    return best ? best.answer : FALLBACK;
  };

  const handleSend = () => {
    const value = input.trim();
    if (!value) return;

    setMessages((prev) => [
      ...prev,
      { text: value, sender: "user" },
      { text: getBotResponse(value), sender: "bot" },
    ]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir chat"
          className="chatbot-fab bg-primary hover:bg-primary-hover text-surface p-3 rounded-full shadow-lg cursor-pointer flex items-center justify-center transition-colors"
        >
          <img
            src={chatbots}
            alt=""
            style={{ height: "70px", width: "70px", filter: "invert(1) brightness(2)" }}
          />
        </button>
      )}

      {isOpen && (
        <div className="bg-surface text-text w-80 h-96 rounded-lg shadow-lg border border-border/60 flex flex-col overflow-hidden">
          <div className="bg-primary text-surface p-4 flex justify-between items-center">
            <h2 className="font-heading text-lg font-bold">Chatbot</h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar chat"
              className="text-surface hover:opacity-80 transition-opacity"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-2 bg-bg/50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`p-2.5 rounded-lg max-w-[85%] text-sm break-words ${message.sender === "user"
                  ? "bg-primary/15 text-text self-end"
                  : "bg-surface-muted text-text self-start"
                  }`}
              >
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-border/60 bg-surface flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Hazme una pregunta..."
              className="flex-1 p-2 bg-bg text-text placeholder:text-text-muted border border-border rounded-l-lg focus:outline-none focus:border-primary text-sm"
            />
            <button
              type="button"
              onClick={handleSend}
              className="bg-primary hover:bg-primary-hover text-surface px-4 py-2 rounded-r-lg text-sm font-medium transition-colors"
            >
              Enviar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};