
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { searchStatute } from "./src/search-statute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    proyecto: "UASD Inteligente",
    mensaje: "Servidor funcionando correctamente",
    estado: "Activo",
  });
});

// Ruta de prueba
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API de UASD Inteligente funcionando",
  });
});

// Recibir preguntas del chatbot
app.post("/api/chat", (req, res) => {
  const { question } = req.body;

  if (!question || !question.trim()) {
    return res.status(400).json({
      error: "Debes proporcionar una pregunta.",
    });
  }

  console.log("Pregunta recibida:", question);

  const results = searchStatute(question, 6);

  if (results.length === 0) {
    return res.json({
      answer:
        "No encontré información suficiente para responder esta pregunta en el Estatuto Orgánico de la UASD. Intenta formularla de otra manera.",
      sources: [],
    });
  }

  const bestResult = results[0];
  let answer;

  const normalizedQuestion = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // Preguntas sobre los órganos de gobierno
  // Preguntas sobre becas
if (normalizedQuestion.includes("beca")) {
  answer = `
El Estatuto Orgánico de la UASD no desarrolla un régimen general de becas estudiantiles en los artículos encontrados.

Sin embargo, menciona las becas en dos disposiciones:

1. Artículo 95: contempla permisos para profesores que realizan estudios de posgrado becados o avalados por la Universidad.

2. Artículo 107: menciona a los estudiantes con becas dentro de las excepciones relacionadas con la representación estudiantil en los organismos de cogobierno.

Por tanto, estos artículos no describen los requisitos, montos ni procedimientos para solicitar una beca estudiantil.

Fuente: Artículos 95 y 107 del Estatuto Orgánico de la UASD.
  `.trim();
}
 // Preguntas sobre los órganos de gobierno
else if (
  normalizedQuestion.includes("organos de gobierno") ||
  normalizedQuestion.includes("organos de cogobierno") ||
  normalizedQuestion.includes("gobierno universitario")
) {
    answer = `
Según el Estatuto Orgánico de la UASD, la estructura de gobierno universitario contempla los siguientes organismos:

1. Claustro Mayor: es la autoridad máxima de la Universidad (Artículo 26).

2. Claustro Menor: participa en decisiones institucionales y tiene atribuciones relacionadas con las reformas del Estatuto, entre otras funciones (Artículos 29 y 31).

3. Consejo Universitario: está integrado por el Rector, los Vicerrectores, los Decanos y representantes de los sectores universitarios. Sus atribuciones están establecidas en el Artículo 34 (Artículos 32 y 34).

El Artículo 25 establece que, según la naturaleza de los asuntos, habrá un Claustro Mayor y un Claustro Menor.

Fuente: Artículos 25, 26, 29, 31, 32 y 34 del Estatuto Orgánico de la UASD.
    `.trim();
  } else if (bestResult.numero === 7) {
    // Preguntas sobre la misión
    answer = `
La misión de la UASD es contribuir al desarrollo cultural, científico, educativo y social de la República Dominicana.

Entre sus principales objetivos se encuentran:

• Formar profesionales, investigadores y técnicos con pensamiento crítico.
• Promover investigaciones científicas, humanísticas, tecnológicas y artísticas.
• Fomentar la cultura de paz, la justicia social, la equidad y el respeto a los derechos humanos.
• Impulsar la innovación, la creatividad y el pensamiento crítico.
• Defender los recursos naturales y proteger el medio ambiente.

En resumen, la Universidad busca contribuir al progreso de la sociedad dominicana mediante la educación, la investigación y la promoción de valores.

Fuente: Artículo 7 del Estatuto Orgánico de la UASD.
    `.trim();
  } else {
    // Respuesta basada en el artículo más relevante
    answer = `
Según el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo:

${bestResult.contenido}

Fuente: Artículo ${bestResult.numero} del Estatuto Orgánico de la UASD.
    `.trim();
  }

  // Fuentes consultadas
  const sources = results.map((article) => ({
    article: article.numero,
    title: article.titulo,
    content: article.contenido,
    relevance: article.relevancia,
  }));

  return res.json({
    answer,
    sources,
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
