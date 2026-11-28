
import { searchStatute } from "./search-statute.js";

const questions = [
  "¿Cuál es la misión de la UASD?",
  "¿Quién es la máxima autoridad de la Universidad?",
  "¿Qué valores tiene la Universidad?",
];

for (const question of questions) {
  console.log("\n================================");
  console.log("PREGUNTA:", question);
  console.log("================================");

  const results = searchStatute(question, 3);

  if (results.length === 0) {
    console.log("No se encontraron artículos relacionados.");
    continue;
  }

  results.forEach((article) => {
    console.log(`\n${article.titulo}`);
    console.log(`Relevancia: ${article.relevancia}`);
    console.log(article.contenido.substring(0, 300) + "...");
  });
}
