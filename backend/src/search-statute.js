
import fs from "node:fs";
import path from "node:path";

const articlesPath = path.resolve("knowledge/articulos.json");

const articles = JSON.parse(
  fs.readFileSync(articlesPath, "utf8")
);

const stopWords = new Set([
  "cual", "cuales", "quien", "quienes", "que",
  "como", "cuando", "donde", "por", "para",
  "con", "sin", "una", "uno", "unos", "unas",
  "el", "la", "los", "las", "de", "del",
  "en", "y", "o", "es", "son", "se", "su",
  "sus", "tiene", "tienen", "sobre", "me",
  "puede", "pueden", "uasd", "universidad",
  "establece", "establecen", "indica", "dice",
  "explica", "segun", "respecto", "acerca"
]);

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Temas con artículos específicos del Estatuto.
const topicRules = [
  {
    name: "organos_gobierno",
    terms: [
      "organos de gobierno",
      "organos de cogobierno",
      "gobierno universitario",
      "estructura de gobierno"
    ],
    articles: [25, 26, 29, 31, 32, 34]
  },
  {
    name: "claustro_mayor",
    terms: ["claustro mayor"],
    articles: [26, 25]
  },
  {
    name: "claustro_menor",
    terms: ["claustro menor"],
    articles: [31, 29, 30]
  },
  {
    name: "consejo_universitario",
    terms: ["consejo universitario"],
    articles: [32, 34, 33]
  },
  {
    name: "rector",
    terms: ["rector", "rectora", "maximo ejecutivo"],
    articles: [36, 35, 38]
  },
  {
    name: "mision",
    terms: ["mision"],
    articles: [7]
  },
  {
    name: "vision",
    terms: ["vision"],
    articles: [8]
  },
  {
    name: "valores",
    terms: ["valores"],
    articles: [9]
  }
];

// Sinónimos para mejorar las coincidencias.
const synonyms = {
  organos: ["organismo", "organismos", "estructura"],
  gobierno: ["cogobierno", "autoridad", "autoridades"],
  funciones: ["atribuciones", "responsabilidades"],
  integrantes: ["miembros", "composicion", "integrado"],
  integrantes: ["miembros", "composicion", "integrado"],
  maxima: ["superior", "principal"],
  autoridad: ["autoridades", "maxima"]
};

function expandKeywords(keywords) {
  const expanded = new Set(keywords);

  for (const keyword of keywords) {
    if (synonyms[keyword]) {
      synonyms[keyword].forEach(word => expanded.add(word));
    }
  }

  return [...expanded];
}

export function searchStatute(question, limit = 5) {
  if (!question || !question.trim()) {
    return [];
  }

  const normalizedQuestion = normalize(question);

  const keywords = normalizedQuestion
    .split(" ")
    .filter(word =>
      word.length > 2 && !stopWords.has(word)
    );

  if (keywords.length === 0) {
    return [];
  }

  const expandedKeywords = expandKeywords(keywords);

  // Detectar un tema específico.
  const topic = topicRules.find(rule =>
    rule.terms.some(term =>
      normalizedQuestion.includes(normalize(term))
    )
  );

  const results = articles.map(article => {
    const content = normalize(article.contenido);
    const words = new Set(content.split(" "));

    let matches = 0;

    for (const keyword of expandedKeywords) {
      if (words.has(keyword)) {
        matches++;
      }
    }

    let score = matches / expandedKeywords.length;

    // Dar prioridad a los artículos relacionados con el tema.
    if (topic) {
      const position = topic.articles.indexOf(article.numero);

      if (position !== -1) {
        score += 3 - position * 0.15;
      }
    }

    return {
      numero: article.numero,
      titulo: article.titulo,
      contenido: article.contenido,
      relevancia: Number(score.toFixed(3))
    };
  });

  return results
    .filter(article => article.relevancia > 0)
    .sort((a, b) => b.relevancia - a.relevancia)
    .slice(0, limit);
}
