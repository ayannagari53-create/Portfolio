import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Sparkles, User, RefreshCw, Volume2, Mic, Terminal } from 'lucide-react';
import { ChatMessage } from '../types';

interface KairoChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KairoChatModal: React.FC<KairoChatModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'kairo',
      text: "👋 Hi! I'm **Kairo AI**, Ayan Nagari's personal AI twin and assistant. Ask me anything about Ayan's projects, technical skills, BCA studies, or availability!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterQuestions = [
    "What are Ayan's core technical skills?",
    "Tell me about Kairo AI and voice assistant features",
    "How does the Wedding Websites platform work?",
    "Is Ayan available for projects or internships?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, conversationHistory: messages })
      });

      const data = await response.json();

      const kairoMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'kairo',
        text: data.reply || "I am standing by! Ask me about Ayan's skills, Python projects, or React applications.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOffline: data.isOffline
      };

      setMessages((prev) => [...prev, kairoMsg]);

      // Simulate voice wave feedback
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 3000);
    } catch (error) {
      console.error("Error chatting with Kairo AI:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'kairo',
        text: "Ayan Nagari is a BCA student and developer skilled in Python, React, Gemini AI, and system automation. Reach out via the contact form or LinkedIn!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-2xl bg-[#12141a] border border-[#D4FF00]/40 rounded-3xl shadow-[0_0_50px_rgba(212,255,0,0.2)] overflow-hidden flex flex-col h-[600px] max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#181b22] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-black flex items-center justify-center shadow-[0_0_15px_#D4FF00]">
                  <Bot className="w-6 h-6" />
                </div>
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#181b22] animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-black text-white text-lg tracking-tight">
                    KAIRO AI ASSISTANT
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#D4FF00]/20 text-[#D4FF00] text-[10px] font-mono font-bold uppercase">
                    GEMINI LIVE
                  </span>
                </div>
                <p className="text-xs text-muted font-mono">
                  Ayan Nagari's Autonomous AI Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isSpeaking && (
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono">
                  <Volume2 className="w-3.5 h-3.5 animate-bounce" />
                  <span>Speaking</span>
                </div>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Close Kairo AI Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-grid-pattern">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'kairo' && (
                  <div className="w-8 h-8 rounded-lg bg-[#D4FF00] text-[#0b0c10] font-bold flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D4FF00] text-[#0b0c10] font-semibold rounded-tr-none shadow-[0_0_15px_rgba(212,255,0,0.2)]'
                      : 'bg-[#181b22] text-slate-200 border border-white/10 rounded-tl-none shadow-lg'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <span className={`block text-[9px] font-mono mt-1 ${
                    msg.sender === 'user' ? 'text-black/60 text-right' : 'text-slate-500'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-white/20 text-white font-bold flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 items-center text-xs font-mono text-[#D4FF00]">
                <div className="w-8 h-8 rounded-lg bg-[#D4FF00] text-[#0b0c10] font-bold flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[#181b22] border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-ping" />
                  <span>Kairo is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Starter Chips */}
          <div className="p-3 bg-[#181b22]/80 border-t border-white/10 overflow-x-auto flex items-center gap-2">
            <span className="text-[10px] font-mono text-muted uppercase shrink-0">SUGGESTED:</span>
            {starterQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#D4FF00]/20 hover:border-[#D4FF00] border border-white/10 text-[11px] font-mono text-slate-300 hover:text-white whitespace-nowrap transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-[#181b22] border-t border-white/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Kairo AI anything about Ayan Nagari..."
                className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4FF00] font-mono"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-3 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-bold disabled:opacity-50 hover:bg-lime-300 transition-colors shadow-[0_0_15px_#D4FF00]"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
