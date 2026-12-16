import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, User, AlertCircle, ExternalLink } from 'lucide-react';
import { ChatMessage } from '../types';

interface AziChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ExplanationDepth = 'auto' | 'beginner' | 'technical';

function renderInlineFormatting(text: string): React.ReactNode {
  // Match markdown links [label](https://...), bold **text**, inline `code`, or bare https:// URLs
  const tokenRegex = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s<>"')\]]+)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, pIdx) => {
    if (!part) return null;

    // Markdown link [label](url)
    const mdMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdMatch) {
      return (
        <a
          key={pIdx}
          href={mdMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#D4FF00] underline decoration-[#D4FF00]/60 underline-offset-2 hover:text-lime-200 font-medium break-all"
        >
          <span>{mdMatch[1]}</span>
          <ExternalLink className="w-3 h-3 inline shrink-0" />
        </a>
      );
    }

    // Bare URL (trim trailing punctuation cleanly if any)
    if (/^https?:\/\//.test(part)) {
      const cleanedUrl = part.replace(/[.,;:!?]+$/, '');
      const trailingPunct = part.slice(cleanedUrl.length);
      return (
        <React.Fragment key={pIdx}>
          <a
            href={cleanedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#D4FF00] underline decoration-[#D4FF00]/60 underline-offset-2 hover:text-lime-200 font-medium break-all"
          >
            <span>{cleanedUrl}</span>
            <ExternalLink className="w-3 h-3 inline shrink-0" />
          </a>
          {trailingPunct}
        </React.Fragment>
      );
    }

    // Bold **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={pIdx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Inline code `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={pIdx}
          className="px-1.5 py-0.5 rounded bg-black/50 text-[#D4FF00] font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <React.Fragment key={pIdx}>{part}</React.Fragment>;
  });
}

function renderFormattedText(text: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => (
    <React.Fragment key={lineIdx}>
      {renderInlineFormatting(line)}
      {lineIdx < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}

export const AziChatModal: React.FC<AziChatModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'azi',
      text: "Hi! I'm AZI, Ayan Nagari's personal AI assistant. Ask me about his skills, education, projects, or development journey.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [depth, setDepth] = useState<ExplanationDepth>('auto');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterQuestions = [
    "Who is Ayan Nagari?",
    "What is Ayan currently learning?",
    "How did Ayan build AgriOne?",
    "Share Ayan's Instagram & LinkedIn",
    "What is AZI?",
    "Compare AgriOne and Athletix"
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

    const historySnapshot = messages.filter(
      (m) => !m.isError && m.id !== 'welcome'
    );
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: historySnapshot,
          depth
        })
      });

      const data = await response.json();

      if (!response.ok || !data.reply) {
        const errMessage =
          data?.error ||
          "AZI could not reach the Gemini API right now. Please check your API key configuration in Settings > Secrets.";
        const errorMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'azi',
          text: errMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isError: true
        };
        setMessages((prev) => [...prev, errorMsg]);
        return;
      }

      const aziMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'azi',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aziMsg]);
    } catch (error) {
      console.error("Error chatting with AZI:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'azi',
        text: "Unable to connect to AZI's server endpoint. Please verify the server is running and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-2xl bg-[#12141a] border border-[#D4FF00]/40 rounded-3xl shadow-[0_0_50px_rgba(212,255,0,0.2)] overflow-hidden flex flex-col h-[620px] max-h-[88vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#181b22] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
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
                    AZI
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#D4FF00]/20 text-[#D4FF00] text-[10px] font-mono font-bold uppercase">
                    ADVANCED ZENITH INTELLIGENCE
                  </span>
                </div>
                <p className="text-xs text-muted font-mono">
                  Ayan Nagari's Technical Representative
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Explanation Level Switch */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 text-[10px] font-mono">
                {(['auto', 'beginner', 'technical'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDepth(mode)}
                    className={`px-2 py-1 rounded-lg uppercase font-bold transition-colors ${
                      depth === mode
                        ? 'bg-[#D4FF00] text-[#0b0c10]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Close AZI Chat"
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
                {msg.sender !== 'user' && (
                  <div
                    className={`w-8 h-8 rounded-lg font-bold flex items-center justify-center shrink-0 mt-1 shadow-md ${
                      msg.isError
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                        : 'bg-[#D4FF00] text-[#0b0c10]'
                    }`}
                  >
                    {msg.isError ? <AlertCircle className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D4FF00] text-[#0b0c10] font-semibold rounded-tr-none shadow-[0_0_15px_rgba(212,255,0,0.2)]'
                      : msg.isError
                      ? 'bg-red-950/50 text-red-200 border border-red-500/40 rounded-tl-none shadow-lg'
                      : 'bg-[#181b22] text-slate-200 border border-white/10 rounded-tl-none shadow-lg'
                  }`}
                >
                  <div className="break-words">
                    {msg.sender === 'user' ? msg.text : renderFormattedText(msg.text)}
                  </div>
                  <span
                    className={`block text-[9px] font-mono mt-1.5 ${
                      msg.sender === 'user' ? 'text-black/60 text-right' : 'text-slate-500'
                    }`}
                  >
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
                  <span>AZI is retrieving personal & project knowledge...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Starter Chips */}
          <div className="p-3 bg-[#181b22] border-t border-white/10 overflow-x-auto flex items-center gap-2">
            <span className="text-[10px] font-mono text-muted uppercase shrink-0">ASK AZI:</span>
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
                placeholder="Ask AZI about Ayan, BCA, Currently Learning, Socials, or Projects..."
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
