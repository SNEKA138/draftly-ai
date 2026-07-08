import React, { useEffect, useRef, useState } from "react";
import { FiSend, FiUser } from "react-icons/fi";
import { toast } from "react-toastify";
import DashboardLayout from "../components/DashboardLayout";
import api from "../api/axios";

const suggestedPrompts = [
  "Write an internship application.",
  "Make this email polite.",
  "Reply to this client.",
  "Summarize this email thread.",
];

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Draftly AI. Ask me to write, rewrite, or polish any email." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text) => {
    const messageText = text ?? input;
    if (!messageText.trim()) return;

    const newMessages = [...messages, { role: "user", content: messageText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const { data } = await api.post("/assistant/chat", {
        message: messageText,
        history: newMessages.slice(-10),
      });
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Assistant failed to respond");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <DashboardLayout title="AI Assistant">
      <div className="card flex flex-col h-[calc(100vh-160px)]">
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div
                className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                  m.role === "user" ? "bg-primary text-white" : "bg-primary-50 text-primary"
                }`}
              >
                {m.role === "user" ? <FiUser size={16} /> : "🤖"}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user" ? "bg-primary text-white rounded-tr-sm" : "bg-gray-50 text-gray-700 rounded-tl-sm"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary-50 text-primary flex items-center justify-center">🤖</div>
              <div className="bg-gray-50 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length <= 1 && (
          <div className="px-6 pb-3 flex flex-wrap gap-2">
            {suggestedPrompts.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="text-xs bg-primary-50 text-primary px-3 py-2 rounded-xl hover:bg-primary-100 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        <div className="border-t border-gray-100 p-4 flex items-center gap-3">
          <textarea
            rows={1}
            className="input-field flex-1 resize-none"
            placeholder="Ask Draftly AI anything about your emails..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={() => send()}
            disabled={loading}
            className="h-12 w-12 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary-600 transition-colors disabled:opacity-50 shrink-0"
          >
            <FiSend size={18} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AIAssistant;
