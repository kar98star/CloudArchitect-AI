import { useEffect, useRef, useState } from "react";
import {
  FiCpu,
  FiMessageCircle,
  FiSend,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { sendAssistantMessage } from "../services/api";

const welcomeMessage = {
  role: "assistant",
  content: "Hi! I can help explain your AWS architecture or answer cloud questions. What would you like to know?",
};

function ChatAssistant({ architecture }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([welcomeMessage]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    const history = messages
      .filter((_, index) => index > 0)
      .slice(-12)
      .map(({ role, content }) => ({
        role,
        content: content.slice(0, 3000),
      }));
    const userMessage = { role: "user", content: message };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const reply = await sendAssistantMessage(message, history, architecture
        ? {
            requirement: architecture.requirement,
            architecture: architecture.architecture,
            security: architecture.security,
            bestPractices: architecture.bestPractices,
            estimatedCost: architecture.estimatedCost,
            costBreakdown: architecture.costBreakdown,
          }
        : null);
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not reach the assistant. Check that the backend is running and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearConversation = () => {
    setMessages([welcomeMessage]);
    setError("");
  };

  return (
    <div className="assistant-widget">
      {isOpen && (
        <section className="assistant-panel" aria-label="CloudArchitect AI assistant">
          <header className="assistant-header">
            <div className="assistant-identity">
              <span className="assistant-avatar"><FiCpu /></span>
              <div>
                <strong>CloudArchitect AI</strong>
                <span><i /> Online · AWS assistant</span>
              </div>
            </div>
            <div className="assistant-tools">
              <button
                type="button"
                className="assistant-icon-button"
                onClick={clearConversation}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <FiTrash2 />
              </button>
              <button
                type="button"
                className="assistant-icon-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                title="Close assistant"
              >
                <FiX />
              </button>
            </div>
          </header>

          <div className="assistant-context">
            {architecture ? "Using your current architecture as context" : "Ask me about AWS or cloud architecture"}
          </div>

          <div className="assistant-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`assistant-message assistant-message-${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.content}
              </div>
            ))}
            {loading && (
              <div className="assistant-message assistant-message-assistant assistant-thinking">
                <span /><span /><span />
              </div>
            )}
            {error && <div className="assistant-error" role="alert">{error}</div>}
            <div ref={messagesEndRef} />
          </div>

          <form className="assistant-compose" onSubmit={handleSubmit}>
            <textarea
              value={input}
              maxLength={3000}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder="Ask a cloud architecture question..."
              aria-label="Message the AI assistant"
              rows={1}
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">
              <FiSend />
            </button>
          </form>
          <div className="assistant-disclaimer">AI responses can be inaccurate. Verify critical design decisions.</div>
        </section>
      )}
      <button
        className={`assistant-launcher${isOpen ? " assistant-launcher-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <FiX /> : <><FiMessageCircle /><span>Ask AI</span></>}
      </button>
    </div>
  );
}

export default ChatAssistant;
