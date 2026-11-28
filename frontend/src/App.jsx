
import { useState } from "react";
import {
  Scale,
  MessageSquare,
  Plus,
  Send,
  BookOpen,
  GraduationCap,
  Menu,
  Trash2,
  Sparkles,
  UserRound,
  Bot,
} from "lucide-react";

import "./App.css";

const suggestedQuestions = [
  {
    icon: BookOpen,
    title: "Conoce la UASD",
    question: "¿Qué es la Universidad Autónoma de Santo Domingo?",
  },
  {
    icon: GraduationCap,
    title: "Derechos estudiantiles",
    question: "¿Cuáles son los derechos de los estudiantes?",
  },
  {
    icon: Scale,
    title: "Autonomía universitaria",
    question: "¿Qué establece el Estatuto sobre la autonomía universitaria?",
  },
  {
    icon: MessageSquare,
    title: "Gobierno universitario",
    question: "¿Cuáles son los organismos de gobierno de la UASD?",
  },
];

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

 

const handleSend = async (e) => {
  e.preventDefault();

  if (!question.trim()) return;

  const userQuestion = question.trim();

  setMessages((previous) => [
    ...previous,
    { role: "user", content: userQuestion },
  ]);

  setQuestion("");

  try {
    const response = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: userQuestion,
      }),
    });

    if (!response.ok) {
      throw new Error("No se pudo procesar la pregunta.");
    }

    const data = await response.json();

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        content: data.answer,
        sources: data.sources || [],
      },
    ]);
  } catch (error) {
    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        content:
          "No pudimos conectar con el servidor. Verifica que el backend esté funcionando.",
        sources: [],
      },
    ]);
  }
};



  const handleNewChat = () => {
    setMessages([]);
    setQuestion("");
    setSidebarOpen(false);
  };

  const selectQuestion = (text) => {
    setQuestion(text);
  };

  return (
    <div className="app-container">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Scale size={25} />
          </div>
          <div>
            <h2>UASD Inteligente</h2>
            <span>Asistente universitario</span>
          </div>
        </div>

        <button className="new-chat-button" onClick={handleNewChat}>
          <Plus size={19} />
          Nueva conversación
        </button>

        <div className="sidebar-section">
          <span className="section-label">PLATAFORMA</span>

          <div className="sidebar-link active">
            <MessageSquare size={18} />
            <span>Chat del Estatuto</span>
          </div>

          <div className="sidebar-link">
            <BookOpen size={18} />
            <span>Estatuto Orgánico</span>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-info">
            <GraduationCap size={22} />
            <div>
              <strong>Universidad Autónoma</strong>
              <span>de Santo Domingo</span>
            </div>
          </div>
          <span className="version">Proyecto académico · 2026</span>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Abrir menú"
          >
            <Menu size={22} />
          </button>

          <div className="topbar-title">
            <span>CONSULTA UNIVERSITARIA</span>
            <h3>Estatuto Orgánico UASD</h3>
          </div>

          <button className="clear-button" onClick={handleNewChat}>
            <Trash2 size={17} />
            <span>Limpiar chat</span>
          </button>
        </header>

        <section className="chat-area">
          {messages.length === 0 ? (
            <div className="welcome-container">
              <div className="welcome-icon">
                <Sparkles size={29} />
              </div>

              <span className="welcome-tag">
                TU ASISTENTE UNIVERSITARIO
              </span>

              <h1>
                ¡Hola! Bienvenido a
                <br />
                <span>UASD Inteligente.</span>
              </h1>

              <p className="welcome-description">
                Consulta el Estatuto Orgánico de la Universidad Autónoma
                de Santo Domingo. Pregunta lo que quieras y descubre
                información sobre nuestra institución.
              </p>

              <div className="suggestions-heading">
                <div>
                  <h3>¿Qué te gustaría conocer?</h3>
                  <p>Selecciona una pregunta para comenzar</p>
                </div>
              </div>

              <div className="suggestions-grid">
                {suggestedQuestions.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      className="suggestion-card"
                      key={index}
                      onClick={() => selectQuestion(item.question)}
                    >
                      <div className="suggestion-icon">
                        <Icon size={21} />
                      </div>
                      <strong>{item.title}</strong>
                      <p>{item.question}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="messages-container">
              {messages.map((message, index) => (
                <div
                  className={`message-row ${message.role}`}
                  key={index}
                >
                  <div className="message-avatar">
                    {message.role === "user" ? (
                      <UserRound size={19} />
                    ) : (
                      <Bot size={20} />
                    )}
                  </div>

                  
<div className="message-content">
  <strong>
    {message.role === "user"
      ? "Tú"
      : "UASD Inteligente"}
  </strong>

  <p>{message.content}</p>

  {message.role === "assistant" &&
    message.sources?.length > 0 && (
      <div className="message-sources">
        <div className="sources-title">
          <BookOpen size={15} />
          <span>Fuentes consultadas</span>
        </div>

        {message.sources.map((source) => (
          <div
            className="source-item"
            key={source.article}
          >
            <span>Artículo {source.article}</span>
            <small>Estatuto Orgánico de la UASD</small>
          </div>
        ))}
      </div>
    )}
</div>

                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="chat-footer">
          <form className="input-container" onSubmit={handleSend}>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Escribe tu pregunta sobre el Estatuto Orgánico..."
              rows="1"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />

            <button
              type="submit"
              className="send-button"
              disabled={!question.trim()}
              aria-label="Enviar pregunta"
            >
              <Send size={19} />
            </button>
          </form>

          <p className="footer-disclaimer">
            Las respuestas estarán fundamentadas en el Estatuto Orgánico
            oficial de la UASD.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
