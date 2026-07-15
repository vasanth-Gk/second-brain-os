"use client";
import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, User, Brain, HelpCircle, Terminal } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "assistant",
      text: "Hello! I am your Second Brain Copilot. Ask me to query your inbox drafts, analyze project progress, summarize topics, or link goals.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      sender: "user",
      text: input.trim(),
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Mock response trigger
    setTimeout(() => {
      let reply = "";
      const text = userMsg.text.toLowerCase();
      if (text.includes("hello") || text.includes("hi")) {
        reply = "Hi there! How can I assist you with your knowledge workspace today?";
      } else if (text.includes("task") || text.includes("goal")) {
        reply = "I've scanned your active checklists. You have tasks and goals currently active. Focus on completing milestones in your Projects workspace.";
      } else if (text.includes("help") || text.includes("how to")) {
        reply = "You can capture ideas in Inbox, convert them to Goals or Tasks, connect tasks inside Projects, and set Reminders.";
      } else {
        reply = "I've reviewed your request. Currently, I am running in local offline mode, but I am ready to summarize note entries or organize reference links.";
      }

      const botMsg: Message = {
        id: crypto.randomUUID(),
        sender: "assistant",
        text: reply,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const sampleQuestions = [
    "Analyze project completion status",
    "List pending high-priority tasks",
    "Find recent bookmarks on web reference",
    "Explain how to process inbox sparks"
  ];

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-505 border border-blue-500/10">
            <Bot className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-55 tracking-tight">AI Assistant</h1>
            <p className="text-xs text-zinc-550">Cognitive copilot. Query information across all workspaces (UI Sandbox).</p>
          </div>
        </div>
      </div>

      {/* Chat Layout Container */}
      <div className="flex-1 min-h-0 flex gap-6">
        
        {/* Main Chat Box */}
        <div className="flex-1 flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/15 overflow-hidden">
          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[80%] ${
                  msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 ${
                  msg.sender === "user" ? "bg-zinc-800 border-zinc-700 text-zinc-350" : "bg-blue-600/15 border-blue-500/15 text-blue-400"
                }`}>
                  {msg.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`rounded-xl px-4 py-2.5 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-zinc-900 border border-zinc-800 text-zinc-200"
                    : "bg-zinc-950/40 border border-zinc-900 text-zinc-300"
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 max-w-[80%] mr-auto items-center animate-pulse">
                <div className="h-8 w-8 rounded-lg border bg-blue-600/10 border-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <span className="text-[10px] text-zinc-500 font-medium">Copilot is writing...</span>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Form input */}
          <form onSubmit={handleSend} className="border-t border-zinc-850 p-4 bg-zinc-950/40 flex gap-2">
            <input
              type="text"
              placeholder="Ask Copilot a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-zinc-900/50 rounded-xl border border-zinc-800 px-4 py-2.5 text-xs text-zinc-250 placeholder-zinc-550 outline-none focus:border-zinc-750"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-600/90 text-white p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Right Sidebar: Sample Prompts */}
        <div className="w-80 shrink-0 hidden md:flex flex-col bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 space-y-4 overflow-y-auto">
          <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Suggested prompts</span>
          <div className="space-y-2">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => setInput(q)}
                className="w-full text-left rounded-xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 p-3 text-[11px] text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer leading-snug"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="border-t border-zinc-850 pt-4 space-y-3">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Agent details</span>
            <div className="space-y-2 text-[10px] font-mono text-zinc-550">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                <span>Memory Partitioning: Online</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Brain className="h-3.5 w-3.5 text-purple-400" />
                <span>Model Parameters: Local NLP</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                <span>Database Sync: LocalStorage</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
