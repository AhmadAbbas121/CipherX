import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, MonitorAsset } from "../types";
import { 
  Send, 
  Terminal, 
  Cpu, 
  RefreshCw, 
  HelpCircle, 
  User, 
  ShieldCheck, 
  Bot 
} from "lucide-react";

interface AisIncidentChatProps {
  selectedAsset: MonitorAsset | null;
}

export default function AisIncidentChat({ selectedAsset }: AisIncidentChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot intro
  useEffect(() => {
    setMessages([
      {
        id: "m-01",
        role: "assistant",
        timestamp: new Date().toLocaleTimeString(),
        content: `### CipherX Threat Advisor Online
Greeting Protocol initialized. I am your active incident responder, digital forensics specialist, and security analyst.

${selectedAsset 
  ? `I have correlated details for selected asset **${selectedAsset.name}** (${selectedAsset.target}). State classification is **${selectedAsset.status.toUpperCase()}** with danger index of **${selectedAsset.threatScore}%**.`
  : "Ask me a security question about configuring firewalls, rotating credentials, sim-swap prevention drills, or diagnosing server policy headers."
}

How shall I direct technical countermeasures, citizen safety, or corporate liability holds?`
      }
    ]);
  }, [selectedAsset]);

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsgText = input.trim();
    setInput("");
    
    const userMsg: ChatMessage = {
      id: `m-${Math.random().toString(36).substr(2, 9)}`,
      role: "user",
      timestamp: new Date().toLocaleTimeString(),
      content: userMsgText
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content
          })),
          activeBreachContext: selectedAsset ? {
            title: selectedAsset.name,
            target: selectedAsset.target,
            status: selectedAsset.status,
            threatScore: selectedAsset.threatScore,
            attackType: selectedAsset.attackType,
            description: selectedAsset.lastIncident
          } : null
        })
      });

      if (!response.ok) throw new Error("Threat Advisor offline or rejected connection");
      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `m-${Math.random().toString(36).substr(2, 9)}`,
        role: "assistant",
        timestamp: new Date().toLocaleTimeString(),
        content: data.reply || "No transmission received from advisor matrix."
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `m-${Math.random().toString(36).substr(2, 9)}`,
        role: "assistant",
        timestamp: new Date().toLocaleTimeString(),
        content: `**Forensic Link Timeout:** Operating under localcached matrix limits. Please ensure outbound communication networks are stable and process keys exist.`
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg flex flex-col h-[400px]">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#30363D] pb-2.5 mb-3 select-none">
        <div className="flex items-center space-x-2">
          <Bot className="h-4 w-4 text-indigo-400 animate-pulse" />
          <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wide">
            SOC Co-Pilot Incident Advisor
          </h4>
        </div>
        {selectedAsset && (
          <span className="text-[7.5px] font-mono bg-indigo-950/40 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded uppercase">
            TARGET_SYNC: {selectedAsset.name}
          </span>
        )}
      </div>

      {/* Messages thread */}
      <div 
        ref={scrollRef}
        className="flex-1 bg-[#0D0F12] border border-[#30363D] rounded-lg p-3 space-y-4 overflow-y-auto scrollbar-thin select-text text-left"
      >
        {messages.map((m) => (
          <div 
            key={m.id} 
            className={`flex space-x-2.5 items-start ${
              m.role === "user" ? "flex-row-reverse space-x-reverse" : ""
            }`}
          >
            {/* Avatar */}
            <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border select-none ${
              m.role === "user" 
                ? "bg-slate-800 border-slate-600 text-slate-305" 
                : "bg-indigo-950 border-indigo-505 text-indigo-400"
            }`}>
              {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Cpu className="h-3.5 w-3.5" />}
            </div>

            {/* Content box */}
            <div className={`min-w-0 max-w-[85%] rounded-lg px-3 py-2 text-xs font-mono space-y-1 ${
              m.role === "user" 
                ? "bg-slate-900 border border-slate-800 text-slate-100" 
                : "bg-[#161B22]/60 border border-[#30363D]/60 text-slate-200"
            }`}>
              <div className="flex items-center justify-between text-[7px] text-slate-550 select-none pb-0.5 border-b border-[#30363D]/30 mb-1">
                <span>{m.role === "user" ? "ADMIN_OPERATOR" : "SENTINEL_AI"}</span>
                <span>{m.timestamp}</span>
              </div>
              
              {/* Markdown support styled cleanly */}
              <div className="leading-relaxed select-text font-mono text-[10.5px] whitespace-pre-wrap">
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex space-x-2 items-start opacity-70">
            <div className="h-6 w-6 rounded-full bg-indigo-950 border border-indigo-505 text-indigo-400 flex items-center justify-center animate-spin">
              <RefreshCw className="h-3 w-3" />
            </div>
            <div className="bg-[#161B22]/60 border border-[#30363D]/60 rounded-lg px-3 py-2 text-xs text-slate-450 font-mono animate-pulse">
              Synthesizing mitigation playbook hold indicators...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="mt-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={selectedAsset ? `Mitigation plans for ${selectedAsset.name}?` : "Inspect SMS hijacking defenses..."}
          className="flex-1 bg-[#0D0F12] border border-[#30363D] rounded-lg px-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-650"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-indigo-650 hover:bg-indigo-550 disabled:bg-slate-850 disabled:text-slate-550 text-white font-sans font-bold text-xs px-3.5 rounded-lg border border-indigo-400/20 flex items-center justify-center cursor-pointer transition-colors"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
