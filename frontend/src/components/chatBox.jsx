import { useState, useEffect, useRef } from "react";
import { Send, Cloud, ArrowLeft, Loader2 } from "lucide-react";

const Chatbox = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I’m your AI Weather Assistant. I can provide forecasts, farming tips, and drought updates. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => scrollToBottom(), [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botMsg = {
        sender: "bot",
        text: data.reply || "Hmm… I couldn’t fetch a response right now. Try again!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "⚠️ Oops! Something went wrong. Please try again later.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 text-gray-800">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-lg border-b border-gray-200 shadow-sm z-50">
        <div className="flex justify-between items-center h-16 px-6 max-w-5xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-900 p-2 rounded-lg shadow-md">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-emerald-900">
                AI Weather Assistant
              </h1>
              <p className="text-xs text-gray-500">
                Climate intelligence at your service
              </p>
            </div>
          </div>
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white rounded-lg transition-all duration-200 font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto pt-20 pb-32 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              } animate-fadeIn`}
            >
              <div
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                } max-w-[80%]`}
              >
                <div
                  className={`px-5 py-3 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-gradient-to-br from-emerald-700 to-emerald-900 text-white rounded-br-md"
                      : "bg-white/90 text-gray-800 rounded-bl-md border border-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
                <span
                  className={`text-xs mt-1.5 px-1 ${
                    msg.sender === "user" ? "text-emerald-800" : "text-gray-500"
                  }`}
                >
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="flex items-center space-x-2 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
                <Loader2 className="w-4 h-4 text-emerald-700 animate-spin" />
                <span className="text-sm text-gray-600">Thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200 shadow-lg">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <form onSubmit={sendMessage} className="flex items-end gap-3">
            <textarea
              rows="1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about forecasts, farming tips, or drought insights..."
              className="flex-1 resize-none border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm placeholder:text-gray-400"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(e);
                }
              }}
              style={{ minHeight: "44px", maxHeight: "120px" }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex items-center justify-center w-11 h-11 bg-gradient-to-br from-emerald-700 to-emerald-900 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Press <span className="font-semibold text-gray-700">Enter</span> to send •{" "}
            <span className="font-semibold text-gray-700">Shift + Enter</span> for new line
          </p>
        </div>
      </footer>

      {/* Fade Animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default Chatbox;

