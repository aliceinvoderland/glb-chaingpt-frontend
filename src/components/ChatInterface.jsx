"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { UserMessage, AIMessage, SystemMessage } from "./Message";
import SuggestionChips from "./SuggestionChips";
import { sendMessage } from "../lib/api";

export default function ChatInterface({ wallet, balance }) {
  const [messages, setMessages] = useState([]); // {role, content}
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const conversationRef = useRef([]); // For OpenAI message history

  const showSuggestions = messages.length === 0;

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = useCallback(async (text) => {
    const userText = (text || input).trim();
    if (!userText || isLoading) return;

    setInput("");
    setError(null);

    // Add user message to display
    const userMsg = { role: "user", content: userText };
    setMessages((prev) => [...prev, { type: "user", content: userText }]);

    // Add to conversation history for OpenAI
    conversationRef.current = [...conversationRef.current, userMsg];

    setIsLoading(true);

    try {
      const reply = await sendMessage(conversationRef.current, wallet);

      // Add AI response to display and history
      setMessages((prev) => [...prev, { type: "ai", content: reply }]);
      conversationRef.current = [...conversationRef.current, { role: "assistant", content: reply }];

      // Keep history to last 10 exchanges (20 messages) to avoid token overflow
      if (conversationRef.current.length > 20) {
        conversationRef.current = conversationRef.current.slice(-20);
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setMessages((prev) => [...prev, { type: "system", content: err.message, msgType: "error" }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, [input, isLoading, wallet]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([]);
    conversationRef.current = [];
    setError(null);
    setInput("");
  };

  return (
    <div className="flex flex-col flex-1 max-w-3xl mx-auto w-full min-h-0">
      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 min-h-0">
        {/* Greeting */}
        <div className="text-center py-4 message-enter">
          <p className="text-xs text-[#3a4170] font-mono mb-1">
            Connected • {balance?.toFixed(0)} GLB tokens available
          </p>
          <h3 className="font-display font-semibold text-white text-lg">
            Hello! How can I help you today? 👋
          </h3>
          <p className="text-[#6b7280] text-sm mt-1">
            Ask me anything about GLB — fees, syllabus, admissions, placements, and more.
          </p>
        </div>

        {/* Suggestions */}
        {showSuggestions && (
          <div className="py-2 message-enter">
            <SuggestionChips onSelect={handleSend} />
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => {
          if (msg.type === "user") return <UserMessage key={i} content={msg.content} />;
          if (msg.type === "ai") return <AIMessage key={i} content={msg.content} />;
          if (msg.type === "system") return <SystemMessage key={i} content={msg.content} type={msg.msgType || "info"} />;
          return null;
        })}

        {/* Typing indicator */}
        {isLoading && <AIMessage isTyping />}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-[#1e2348] bg-[#0a0b1a]/80 backdrop-blur-sm px-4 py-4">
        {/* Toolbar */}
        {messages.length > 0 && (
          <div className="flex justify-end mb-2">
            <button
              onClick={clearChat}
              className="text-[10px] text-[#3a4170] hover:text-[#8b93c9] font-mono transition-colors px-2 py-1 rounded hover:bg-[#141630]"
            >
              ✕ Clear chat
            </button>
          </div>
        )}

        <div className="flex gap-3 items-end">
          {/* Text input */}
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about fees, syllabus, events, placements…"
              rows={1}
              disabled={isLoading}
              className="w-full bg-[#141630] border border-[#1e2348] focus:border-glb-600 rounded-2xl px-4 py-3 text-sm text-white placeholder-[#3a4170] resize-none outline-none transition-colors duration-200 disabled:opacity-50 leading-relaxed max-h-32 overflow-y-auto"
              style={{ minHeight: "48px" }}
              onInput={(e) => {
                e.target.style.height = "48px";
                e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
              }}
            />
          </div>

          {/* Send button */}
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 rounded-2xl bg-glb-600 hover:bg-glb-500 disabled:bg-[#1e2348] disabled:text-[#3a4170] text-white flex items-center justify-center transition-all duration-150 active:scale-90 flex-shrink-0 shadow-lg"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            )}
          </button>
        </div>

        <p className="text-[10px] text-[#2a3060] text-center mt-3 font-mono">
          GLB ChainGPT answers only from college knowledge base • Powered by OpenAI
        </p>
      </div>
    </div>
  );
}
