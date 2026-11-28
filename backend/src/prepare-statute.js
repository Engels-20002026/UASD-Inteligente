
import fs from "node:fs";
import path from "node:path";

function prepareStatute() {
  try {
    const inputPath = path.resolve("knowledge/estatuto.txt");
    const outputPath = path.resolve("knowledge/articulos.json");

    console.log("Preparando artículos del Estatuto...");

    if (!fs.existsSync(inputPath)) {
      throw new Error("No se encontró el archivo estatuto.txt");
    }

    let text = fs.readFileSync(inputPath, "utf8");

    // Unir palabras cortadas al final de una línea.
    text = text.replace(
      /([a-záéíóúñ])-\s*\n\s*([a-záéíóúñ])/gi,
      "$1$2"
    );

    // Normalizar espacios y saltos de línea.
    text = text
      .replace(/\r/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n");

    // Eliminar el glosario y todo el contenido posterior.
 const glossaryPosition = text.search(
  /GLOSARIO[\s\S]{0,150}?por el Consejo Universitario/i
);

    if (glossaryPosition !== -1) {
      text = text.slice(0, glossaryPosition);
      console.log("Glosario excluido correctamente.");
    }

    // Identificar los encabezados de los artículos.
    const regex = /^[ \t]*ART[ÍI]CULO[ \t]+(\d+)[ \t]*$/gim;

    const matches = [...text.matchAll(regex)];
    const articles = [];

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];

      const start = match.index + match[0].length;

      const end =
        i + 1 < matches.length
          ? matches[i + 1].index
          : text.length;

      const number = Number(match[1]);

      let content = text.slice(start, end).trim();

      // Limpiar encabezados y números de página.
      content = content
        .replace(/Aprobado por el Claustro Mayor\s*\d*/gi, "")
        .replace(/\b\d+\s+Estatuto Orgánico\b/gi, "")
        .replace(/[ \t]*\n[ \t]*/g, " ")
        .replace(/ {2,}/g, " ")
        .trim();

        // Limpiar contenido adicional posterior al artículo 146.
if (number === 146) {
  content = content.split(
    "en sus sesiones del 30 de agosto"
  )[0].trim();
}

      if (content.length > 0) {
        articles.push({
          numero: number,
          titulo: `Artículo ${number}`,
          contenido: content,
        });
      }
    }

    if (articles.length === 0) {
      throw new Error("No se encontraron artículos en el documento.");
    }

    // Guardar los artículos procesados.
    fs.writeFileSync(
      outputPath,
      JSON.stringify(articles, null, 2),
      "utf8"
    );

    console.log("--------------------------------");
    console.log("PROCESAMIENTO COMPLETADO");
    console.log("--------------------------------");
    console.log("Artículos encontrados:", articles.length);
    console.log("Primer artículo:", articles[0].titulo);
    console.log("Último artículo:", articles.at(-1).titulo);
    console.log("Último contenido:", articles.at(-1).contenido.slice(-300));
    console.log("Archivo generado: knowledge/articulos.json");

  } catch (error) {
    console.error("Error:", error.message);
  }
}

prepareStatute();
