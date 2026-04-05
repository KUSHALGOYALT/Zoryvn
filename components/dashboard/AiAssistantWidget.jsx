"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, LineChart } from "lucide-react";

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi Kushal! I noticed an unusual spike in your 'Entertainment' expenses this week. Want me to analyze this?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");
    
    // Mock AI reply
    let replyText = "Analyzing... It seems you spent 15% more on OTT subscriptions and movies this month compared to last. I suggest reviewing your subscriptions.";
    const lower = input.trim().toLowerCase();
    
    if (lower === "hi" || lower === "hello" || lower === "hey") {
      replyText = "Hello Kushal! How can I assist you with your finances today? I can analyze your spending, check your 80C limits, or summarize your recent transactions.";
    } else if (lower.includes("zorvyn")) {
      replyText = "Zorvyn is performing exceptionally well! We've noticed positive growth in your managed portfolios.";
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: replyText }]);
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center animate-float z-50 transition-transform hover:scale-110 group"
            style={{ 
              background: "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)",
              boxShadow: "0 8px 30px rgba(19, 102, 217, 0.3)" 
            }}
          >
            <Sparkles size={24} color="#fff" />
            <div className="absolute right-full mr-4 bg-white px-3 py-1.5 rounded-lg shadow-lg text-[11px] font-semibold text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Ask Wealth AI
            </div>
            <div className="absolute inset-0 rounded-full animate-glow opacity-50 pointer-events-none"></div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.3 }}
            className="fixed bottom-6 right-6 w-[340px] shadow-2xl rounded-2xl flex flex-col z-50 overflow-hidden"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ background: "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)" }}>
              <div className="flex items-center gap-2">
                <Sparkles size={16} color="#fff" />
                <span className="text-white font-semibold text-sm">Wealth Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="p-4 flex flex-col gap-3 min-h-[300px] max-h-[400px] overflow-y-auto" style={{ background: "var(--bg)" }}>
              {messages.map((m, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed shadow-sm ${
                      m.role === "user" 
                        ? "bg-[var(--accent)] text-white rounded-br-sm" 
                        : "bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] rounded-tl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-[var(--surface)] border-t border-[var(--border)] flex items-center gap-2">
              <input 
                type="text"
                placeholder="Ask about your finances..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-[var(--bg2)] rounded-xl px-4 py-2 text-[13px] text-[var(--text)] outline-none border border-transparent focus:border-[var(--accent)] transition-colors"
              />
              <button 
                onClick={handleSend}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white transition-transform hover:scale-105"
                style={{ background: "var(--accent)" }}
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
