# UASD Inteligente

### Chatbot de consulta del Estatuto Orgánico de la Universidad Autónoma de Santo Domingo

UASD Inteligente es una aplicación web que permite realizar preguntas en lenguaje natural sobre el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo (UASD).

El sistema busca información en los artículos procesados del documento y presenta respuestas acompañadas de referencias para facilitar la consulta.

## Objetivo del proyecto

Facilitar el acceso a información del Estatuto Orgánico de la UASD mediante una interfaz conversacional sencilla e intuitiva.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express
- CORS
- dotenv
- pdf-parse

### Procesamiento de información
- Extracción de texto desde PDF.
- Organización de artículos en formato JSON.
- Búsqueda mediante palabras clave, sinónimos y reglas temáticas.

## Funcionalidades principales

- Interfaz interactiva de chatbot.
- Consultas en lenguaje natural.
- Búsqueda en los 146 artículos procesados del Estatuto.
- Respuestas acompañadas de fuentes.
- Identificación de artículos relacionados.
- Validación de preguntas vacías.
- Manejo de consultas sin información suficiente.

## Estructura del proyecto

```text
UASD-Inteligente/
│
├── backend/
│   ├── knowledge/
│   │   ├── estatuto.pdf
│   │   ├── estatuto.txt
│   │   └── articulos.json
│   │
│   ├── src/
│   │   ├── prepare-statute.js
│   │   └── search-statute.js
│   │
│   ├── evidencias/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── documentacion/
│   └── Documento_Tecnico_UASD_Inteligente.pdf
│
└── README.md
```

## Requisitos para ejecutar el proyecto

Antes de comenzar, se necesita:

- Node.js instalado.
- npm instalado.
- Visual Studio Code o cualquier editor de código.
- Navegador web actualizado.

## Instalación y ejecución

### 1. Descargar el proyecto

Clonar el repositorio desde GitHub:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar en la carpeta:

```bash
cd UASD-Inteligente
```

### 2. Configurar el backend

Abrir una terminal y ejecutar:

```bash
cd backend
npm install
```

Iniciar el servidor:

```bash
npm run dev
```

El backend se ejecutará en:

```text
http://localhost:3000
```

### 3. Configurar el frontend

Abrir una segunda terminal y ejecutar:

```bash
cd frontend
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

Vite mostrará la dirección local donde se puede abrir la aplicación, normalmente:

```text
http://localhost:5173
```

### 4. Probar la aplicación

Con ambos servidores funcionando, abrir en el navegador la dirección indicada por Vite.

Escribir una pregunta en el chatbot y comprobar la respuesta y los artículos relacionados.

## Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | / | Información general del servidor. |
| GET | /api/health | Verificación del estado de la API. |
| POST | /api/chat | Procesamiento de preguntas y recuperación de información. |

### Ejemplo de consulta

```json
{
  "question": "¿Cuál es la máxima autoridad de la UASD?"
}
```

## Ejemplos de preguntas

- ¿Cuáles son los órganos de gobierno de la UASD?
- ¿Cuál es la misión de la Universidad?
- ¿Cuál es la máxima autoridad de la UASD?
- ¿Quiénes integran el Consejo Universitario?
- ¿Cuáles son las funciones del Claustro Menor?
- ¿Qué establece el Estatuto sobre las becas estudiantiles?

## Documentación y evidencias

El proyecto incluye un documento técnico en PDF con la descripción del problema, arquitectura, tecnologías, funcionalidades, endpoints y evidencias de funcionamiento.

## Consideraciones

El sistema utiliza un mecanismo de búsqueda basado en palabras clave, sinónimos y reglas temáticas. No utiliza un modelo de inteligencia artificial generativa.

Las respuestas deben contrastarse con los artículos citados y con la versión oficial vigente del Estatuto Orgánico.

## Autor

**Engels Mejía**

Proyecto final de la asignatura Laboratorio de Lenguaje de Programación III – Web.

Universidad Autónoma de Santo Domingo (UASD).

Noviembre de 2026.