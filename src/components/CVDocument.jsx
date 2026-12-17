import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

// Evita que react-pdf corte palabras con guiones al justificar el texto
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 48,
    fontFamily: "Times-Roman",
    fontSize: 10.5,
    lineHeight: 1.3,
    color: "#000",
  },
  name: {
    fontSize: 20,
    fontFamily: "Times-Bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  role: { textAlign: "center", fontFamily: "Times-Italic", marginTop: 2 },
  contact: { textAlign: "center", fontSize: 9.5, marginTop: 4 },
  link: { color: "#000", textDecoration: "none" },
  summary: { marginTop: 10, textAlign: "justify" },

  section: { marginTop: 11 },
  sectionTitle: {
    fontFamily: "Times-Bold",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    borderBottomWidth: 0.75,
    borderBottomColor: "#000",
    paddingBottom: 2,
    marginBottom: 6,
  },

  entry: { marginBottom: 7 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  bold: { fontFamily: "Times-Bold" },
  italic: { fontFamily: "Times-Italic" },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 10 },
  bullet: { width: 10 },
  bulletText: { flex: 1, textAlign: "justify" },
});

/* ---------- Utilidades ---------- */

const arr = (v) => (Array.isArray(v) ? v : []);

const clean = (url = "") =>
  String(url ?? "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const isPresent = (v) => /^(actual|presente|present)$/i.test(String(v ?? ""));

// "2025-05" -> "May 2025" | "2021" -> "2021"
const fmtDate = (v) => {
  if (!v) return "";
  const [year, month] = String(v).split("-");
  const name = month ? MONTHS[Number(month) - 1] : "";
  return [name, year].filter(Boolean).join(" ");
};

// Usa `periodo` si existe; si no, lo arma con `inicio` y `fin`
const formatPeriod = (item = {}) => {
  if (item.periodo) return item.periodo;
  if (!item.inicio && !item.fin) return "";
  const start = fmtDate(item.inicio);
  const end = !item.fin || isPresent(item.fin) ? "Actual" : fmtDate(item.fin);
  return [start, end].filter(Boolean).join(" - ");
};

// Ordena de lo más reciente a lo más antiguo. Sin fechas, conserva el orden del JSON.
const endKey = (item) => {
  if (!item.inicio && !item.fin) return null;
  return !item.fin || isPresent(item.fin) ? "9999-99" : String(item.fin);
};

const byRecent = (a, b) => {
  const ka = endKey(a);
  const kb = endKey(b);
  if (ka === null || kb === null) return 0;
  if (ka !== kb) return ka < kb ? 1 : -1;
  return String(b.inicio ?? "").localeCompare(String(a.inicio ?? ""));
};

/* ---------- Piezas reutilizables ---------- */

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Bullet = ({ children }) => (
  <View style={styles.bulletRow}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.bulletText}>{children}</Text>
  </View>
);

const Labeled = ({ label, children }) => (
  <Bullet>
    <Text style={styles.bold}>{label}: </Text>
    {children}
  </Bullet>
);

const MaybeLink = ({ href, children }) =>
  href ? (
    <Link src={href} style={styles.link}>
      {children}
    </Link>
  ) : (
    <Text>{children}</Text>
  );

/* ---------- Documento ---------- */

const CVDocument = ({ data }) => {
  const perfil = data?.perfil ?? {};
  const contacto = perfil.contacto ?? {};
  const maxProyectos = data?.cv?.maxProyectos ?? 3;

  const educacion = [...arr(data?.educacion)].sort(byRecent);
  const experiencia = [...arr(data?.experiencia)].sort(byRecent);
  const proyectos = [...arr(data?.proyectos)]
    .sort((a, b) => Number(!!b.destacado) - Number(!!a.destacado))
    .slice(0, maxProyectos);
  const habilidades = arr(data?.habilidades);
  const metodologias = arr(data?.metodologias);
  const herramientas = arr(data?.herramientas);
  const certificaciones = [...arr(data?.certificaciones)];
  const reconocimientos = arr(data?.reconocimientos);
  const actividades = arr(data?.actividades);
  const idiomas = arr(data?.idiomas);
  const intereses = arr(data?.intereses);

  const contactItems = [
    { text: perfil.ubicacion },
    { text: contacto.email, href: contacto.email && `mailto:${contacto.email}` },
    {
      text: contacto.telefono,
      href: contacto.telefono && `tel:${contacto.telefono.replace(/\s+/g, "")}`,
    },
    { text: clean(contacto.linkedin), href: contacto.linkedin },
    { text: clean(contacto.github), href: contacto.github },
    { text: clean(perfil.sitioWeb), href: perfil.sitioWeb },
  ].filter((i) => i.text);

  const summary = perfil.resumen || perfil.introduccion;
  const hasSkills =
    habilidades.length > 0 || metodologias.length > 0 || herramientas.length > 0;

  return (
    <Document title={`CV - ${perfil.nombre ?? ""}`} author={perfil.nombre}>
      <Page size="LETTER" style={styles.page}>
        {/* Encabezado */}
        <Text style={styles.name}>{perfil.nombre}</Text>
        {perfil.rol && <Text style={styles.role}>{perfil.rol}</Text>}

        {contactItems.length > 0 && (
          <Text style={styles.contact}>
            {contactItems.map((item, i) => (
              <Text key={i}>
                {i > 0 ? "  |  " : ""}
                <MaybeLink href={item.href}>{item.text}</MaybeLink>
              </Text>
            ))}
          </Text>
        )}

        {summary && <Text style={styles.summary}>{summary}</Text>}

        {/* Educación */}
        {educacion.length > 0 && (
          <Section title="Educación">
            {educacion.map((e, i) => (
              <View key={e.id || i} style={styles.entry} wrap={false}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{e.institucion}</Text>
                  {e.ubicacion ? <Text>{e.ubicacion}</Text> : null}
                </View>
                <View style={styles.row}>
                  <Text style={styles.italic}>{e.titulo}</Text>
                  {formatPeriod(e) ? <Text>{formatPeriod(e)}</Text> : null}
                </View>
                {e.descripcion ? <Bullet>{e.descripcion}</Bullet> : null}
                {e.promedio ? <Labeled label="Promedio">{e.promedio}</Labeled> : null}
                {arr(e.honores).length > 0 && (
                  <Labeled label="Honores">{e.honores.join(", ")}</Labeled>
                )}
                {arr(e.materiasRelevantes).length > 0 && (
                  <Labeled label="Materias relevantes">
                    {e.materiasRelevantes.join(", ")}
                  </Labeled>
                )}
              </View>
            ))}
          </Section>
        )}

        {/* Experiencia */}
        {experiencia.length > 0 && (
          <Section title="Experiencia profesional">
            {experiencia.map((exp, i) => (
              <View key={exp.id || i} style={styles.entry} wrap={false}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{exp.empresa}</Text>
                  {exp.ubicacion ? <Text>{exp.ubicacion}</Text> : null}
                </View>
                <View style={styles.row}>
                  <Text style={styles.italic}>{exp.puesto}</Text>
                  {formatPeriod(exp) ? <Text>{formatPeriod(exp)}</Text> : null}
                </View>
                {exp.descripcion ? <Bullet>{exp.descripcion}</Bullet> : null}
                {arr(exp.logros).map((logro, j) => (
                  <Bullet key={j}>{logro}</Bullet>
                ))}
                {arr(exp.tecnologias).length > 0 && (
                  <Labeled label="Tecnologías">{exp.tecnologias.join(", ")}</Labeled>
                )}
              </View>
            ))}
          </Section>
        )}

        {/* Proyectos */}
        {proyectos.length > 0 && (
          <Section title="Proyectos">
            {proyectos.map((p, i) => {
              const mainLink = p.demoUrl || p.repoUrl;
              return (
                <View key={p.id || i} style={styles.entry} wrap={false}>
                  <View style={styles.row}>
                    <Text style={styles.bold}>{p.titulo}</Text>
                    {mainLink ? (
                      <MaybeLink href={mainLink}>{clean(mainLink)}</MaybeLink>
                    ) : null}
                  </View>
                  {p.descripcion ? <Bullet>{p.descripcion}</Bullet> : null}
                  {p.demoUrl && p.repoUrl ? (
                    <Labeled label="Código">
                      <MaybeLink href={p.repoUrl}>{clean(p.repoUrl)}</MaybeLink>
                    </Labeled>
                  ) : null}
                  {arr(p.tecnologias).length > 0 && (
                    <Labeled label="Tecnologías">{p.tecnologias.join(", ")}</Labeled>
                  )}
                </View>
              );
            })}
          </Section>
        )}

        {/* Habilidades */}
        {hasSkills && (
          <Section title="Habilidades técnicas">
            {habilidades.map((h, i) => (
              <Text key={i} style={{ marginBottom: 2 }}>
                <Text style={styles.bold}>{h.categoria}: </Text>
                {arr(h.items).join(", ")}
              </Text>
            ))}
            {metodologias.length > 0 && (
              <Text style={{ marginBottom: 2 }}>
                <Text style={styles.bold}>Metodologías: </Text>
                {metodologias.join(", ")}
              </Text>
            )}
            {herramientas.length > 0 && (
              <Text style={{ marginBottom: 2 }}>
                <Text style={styles.bold}>Herramientas: </Text>
                {herramientas.join(", ")}
              </Text>
            )}
          </Section>
        )}

        {/* Certificaciones */}
        {certificaciones.length > 0 && (
          <Section title="Certificaciones">
            {certificaciones.map((c, i) => (
              <View key={c.id || i} style={styles.row} wrap={false}>
                <Text>
                  <MaybeLink href={c.url}>
                    <Text style={styles.bold}>{c.nombre}</Text>
                  </MaybeLink>
                  {c.emisor ? `, ${c.emisor}` : ""}
                </Text>
                {c.fecha ? <Text>{c.fecha}</Text> : null}
              </View>
            ))}
          </Section>
        )}

        {/* Reconocimientos */}
        {reconocimientos.length > 0 && (
          <Section title="Reconocimientos">
            {reconocimientos.map((r, i) => (
              <View key={r.id || i} style={styles.entry} wrap={false}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{r.nombre}</Text>
                  {r.fecha ? <Text>{r.fecha}</Text> : null}
                </View>
                {r.organizador ? <Text style={styles.italic}>{r.organizador}</Text> : null}
                {r.descripcion ? <Bullet>{r.descripcion}</Bullet> : null}
              </View>
            ))}
          </Section>
        )}

        {/* Actividades y liderazgo */}
        {actividades.length > 0 && (
          <Section title="Actividades y liderazgo">
            {actividades.map((a, i) => (
              <View key={a.id || i} style={styles.entry} wrap={false}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{a.organizacion}</Text>
                  {formatPeriod(a) ? <Text>{formatPeriod(a)}</Text> : null}
                </View>
                {a.rol ? <Text style={styles.italic}>{a.rol}</Text> : null}
                {a.descripcion ? <Bullet>{a.descripcion}</Bullet> : null}
              </View>
            ))}
          </Section>
        )}

        {/* Idiomas */}
        {idiomas.length > 0 && (
          <Section title="Idiomas">
            <Text>
              {idiomas
                .map((l) => (l.nivel ? `${l.language} (${l.nivel})` : l.language))
                .join("  ·  ")}
            </Text>
          </Section>
        )}

        {/* Intereses */}
        {intereses.length > 0 && (
          <Section title="Intereses">
            <Text>{intereses.join(", ")}</Text>
          </Section>
        )}
      </Page>
    </Document>
  );
};

export default CVDocument;