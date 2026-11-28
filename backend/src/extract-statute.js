
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

async function extractStatute() {
  try {
    const pdfPath = path.resolve("knowledge/estatuto.pdf");
    const outputPath = path.resolve("knowledge/estatuto.txt");

    console.log("Leyendo Estatuto Orgánico...");

    if (!fs.existsSync(pdfPath)) {
      throw new Error("No se encontró el archivo estatuto.pdf");
    }

    const pdfBuffer = fs.readFileSync(pdfPath);

    const data = await pdf(pdfBuffer);

    const text = data.text
      .replace(/\r/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!text) {
      throw new Error(
        "No se pudo extraer texto. El PDF podría ser escaneado."
      );
    }

    fs.writeFileSync(outputPath, text, "utf8");

    console.log("--------------------------------");
    console.log("EXTRACCIÓN COMPLETADA");
    console.log("--------------------------------");
    console.log("Páginas:", data.numpages);
    console.log("Caracteres:", text.length);
    console.log("Archivo generado: knowledge/estatuto.txt");

  } catch (error) {
    console.error("Error al extraer el Estatuto:", error.message);
  }
}

extractStatute();
