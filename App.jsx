import { useState, useRef, useEffect } from "react";

const QUICK_PROMPTS = [
  { icon: "💰", label: "How do I start budgeting?" },
  { icon: "📈", label: "Explain compound interest" },
  { icon: "🎓", label: "How do student loans work?" },
  { icon: "💳", label: "How do I build credit as a student?" },
  { icon: "📊", label: "What's a Roth IRA?" },
  { icon: "🧾", label: "How do I file taxes as a student?" },
];

function TypingIndicator() {
  return (
    <div style={{ display: "flex", gap: "5px", alignItems: "center", padding: "4px 0" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} className={`dot dot-${i}`} />
      ))}
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
      {!isUser && <div className="avatar">🌱</div>}
      <div className={`bubble ${isUser ? "user-bubble" : "ai-bubble"}`}>
        {msg.content}
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey! I'm FinWise 🌱 — your student financial advisor. Whether you're trying to budget on a tight income, understand student loans, or start investing, I've got you.\n\nWhat financial topic can I help you with today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) throw new Error("API error");
      const data = await response.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Oops, something went wrong. Please try again!" },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInput = (e) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html, body, #root {
          height: 100%;
          font-family: 'Sora', sans-serif;
          background: #060d0a;
          color: #f0fdf4;
          overflow: hidden;
        }

        .app {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background:
            radial-gradient(ellipse at 20% 20%, rgba(20,83,45,0.25) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 80%, rgba(15,60,35,0.2) 0%, transparent 60%),
            #060d0a;
        }

        /* Header */
        .header {
          padding: 18px 24px;
          border-bottom: 1px solid rgba(34,197,94,0.12);
          display: flex;
          align-items: center;
          gap: 14px;
          background: rgba(0,0,0,0.3);
          backdrop-filter: blur(12px);
          flex-shrink: 0;
        }
        .header-logo {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px;
          animation: pulse-glow 3s infinite;
          flex-shrink: 0;
        }
        .header-title { font-weight: 700; font-size: 18px; letter-spacing: -0.3px; }
        .header-sub { font-size: 12px; color: #4ade80; font-family: 'DM Mono', monospace; }
        .header-badge {
          margin-left: auto;
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: #86efac;
          background: rgba(34,197,94,0.08);
          padding: 4px 10px; border-radius: 20px;
          border: 1px solid rgba(34,197,94,0.15);
        }
        .badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; }

        /* Messages */
        .messages {
          flex: 1; overflow-y: auto;
          padding: 20px 20px 10px;
          display: flex; flex-direction: column;
        }
        .messages::-webkit-scrollbar { width: 4px; }
        .messages::-webkit-scrollbar-thumb { background: rgba(34,197,94,0.2); border-radius: 4px; }

        .message-row {
          display: flex;
          margin-bottom: 16px;
          gap: 10px;
          align-items: flex-end;
          animation: fadeSlideIn 0.3s ease forwards;
        }
        .user-row { justify-content: flex-end; }
        .ai-row { justify-content: flex-start; }

        .avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(34,197,94,0.3);
        }

        .bubble {
          max-width: 72%;
          padding: 12px 16px;
          font-size: 14.5px;
          line-height: 1.6;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .user-bubble {
          border-radius: 18px 18px 4px 18px;
          background: linear-gradient(135deg, #166534, #15803d);
          box-shadow: 0 4px 15px rgba(22,101,52,0.4);
        }
        .ai-bubble {
          border-radius: 18px 18px 18px 4px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(8px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        /* Typing dots */
        .typing-row {
          display: flex; align-items: flex-end; gap: 10px;
          margin-bottom: 16px;
        }
        .dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #4ade80;
          animation: bounce 1.2s infinite;
        }
        .dot-0 { animation-delay: 0s; }
        .dot-1 { animation-delay: 0.2s; }
        .dot-2 { animation-delay: 0.4s; }
        .typing-bubble {
          padding: 12px 16px;
          border-radius: 18px 18px 18px 4px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
        }

        /* Quick prompts */
        .quick-prompts {
          padding: 0 20px 12px;
          display: flex; gap: 8px; flex-wrap: wrap;
          flex-shrink: 0;
        }
        .quick-btn {
          padding: 7px 13px;
          border-radius: 20px;
          border: 1px solid rgba(34,197,94,0.2);
          background: rgba(34,197,94,0.06);
          color: #86efac;
          font-size: 12.5px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Sora', sans-serif;
          display: flex; align-items: center; gap: 5px;
        }
        .quick-btn:hover {
          background: rgba(34,197,94,0.15);
          border-color: rgba(34,197,94,0.4);
          transform: translateY(-1px);
        }

        /* Input area */
        .input-area {
          padding: 12px 20px 20px;
          flex-shrink: 0;
          border-top: 1px solid rgba(34,197,94,0.08);
        }
        .input-box {
          display: flex; gap: 10px; align-items: flex-end;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(34,197,94,0.2);
          border-radius: 16px;
          padding: 10px 12px;
          transition: border-color 0.2s;
        }
        .input-box:focus-within {
          border-color: rgba(34,197,94,0.45);
        }
        textarea {
          flex: 1;
          background: transparent; border: none; outline: none;
          color: #f0fdf4;
          font-size: 14.5px;
          font-family: 'Sora', sans-serif;
          resize: none; line-height: 1.5;
          max-height: 120px; overflow-y: auto;
        }
        textarea::placeholder { color: rgba(134,239,172,0.35); }
        .send-btn {
          width: 36px; height: 36px;
          border-radius: 50%; border: none;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
          font-size: 15px;
        }
        .send-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #16a34a, #15803d);
          transform: scale(1.05);
        }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .disclaimer {
          text-align: center; font-size: 11px;
          color: rgba(134,239,172,0.35);
          margin-top: 8px;
          font-family: 'DM Mono', monospace;
        }

        /* Footer */
        .footer {
          text-align: center;
          font-size: 11px;
          color: rgba(134,239,172,0.25);
          padding: 0 20px 6px;
          font-family: 'DM Mono', monospace;
          flex-shrink: 0;
        }
        .footer span { color: rgba(134,239,172,0.45); }

        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(34,197,94,0.15); }
          50% { box-shadow: 0 0 40px rgba(34,197,94,0.3); }
        }
      `}</style>

      <div className="app">
        {/* Header */}
        <div className="header">
          <div className="header-logo">🌱</div>
          <div>
            <div className="header-title">FinWise</div>
            <div className="header-sub">Student Financial Advisor · AI-Powered</div>
          </div>
          <div className="header-badge">
            <div className="badge-dot" />
            Online
          </div>
        </div>

        {/* Messages */}
        <div className="messages">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} />
          ))}
          {loading && (
            <div className="typing-row">
              <div className="avatar">🌱</div>
              <div className="typing-bubble">
                <TypingIndicator />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick prompts (only on fresh chat) */}
        {messages.length <= 1 && (
          <div className="quick-prompts">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p.label}
                className="quick-btn"
                onClick={() => sendMessage(p.label)}
              >
                {p.icon} {p.label}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="input-area">
          <div className="input-box">
            <textarea
              ref={(el) => { inputRef.current = el; textareaRef.current = el; }}
              value={input}
              onChange={handleInput}
              onKeyDown={handleKey}
              placeholder="Ask about budgeting, loans, credit, investing…"
              rows={1}
            />
            <button
              className="send-btn"
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
            >
              ↑
            </button>
          </div>
          <div className="disclaimer">
            For major decisions, consult a licensed financial advisor or your campus aid office.
          </div>
        </div>

        {/* Footer credit */}
        <div className="footer">
          Built by <span>Your Name</span> · Powered by Claude AI
        </div>
      </div>
    </>
  );
}
