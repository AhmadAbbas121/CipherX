import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, ShieldAlert, Cpu, Sparkles, AlertTriangle, AlertCircle, Trash2 } from "lucide-react";
import { ChatMessage, UserRole } from "../types";

interface SecurityAssistantProps {
  currentRole: UserRole;
  activeContext: any; // Context of searched query
}

export default function SecurityAssistant({ currentRole, activeContext }: SecurityAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Set initial welcome state depending on selected profile role
  useEffect(() => {
    const welcomeMessages: Record<UserRole, string> = {
      citizen: `### SentinelX Security Core Online
Hello! I am your AI Cyber Security Assistant. I see you are logged in under the **Citizen Portal** profile. 
I can help explain credential leaks, analyze your accounts, and provide straightforward mitigation guidelines to protect you against identity theft. 

Ask me anything, or run one of the action shortcuts below!`,
      legal: `### Legal Defensibility Forensics Active
SentinelX counsel node synchronized. You are logged as a **Legal Intelligence Specialist**.
I can reconstruct incident evidence timelines, assess CCPA or GDPR penalty liabilities, and draft litigation disclosures or client advisories. 

How can I assist your case discovery today?`,
      government: `### Federal Security Operations Node Online
Sovereign intelligence synchronized. Running **Government Operations Center**.
I can help map Advanced Persistent Threat actors (APTs), summarize critical security infrastructure vectors, and explain geopolitical implications of active exploits.

Awaiting operational query vectors.`,
      enterprise: `### Enterprise Threat Hardening AI Sync
Zero-Trust SOC cockpit live. You are logged under the **Enterprise Security Specialist** profile.
I can analyze SIEM event triggers, specify Snort or Sigflow rules, inspect Active Directory vulnerability paths, and provide remediation playbooks.

Input payload context or select an incident triage strategy below.`
    };

    setMessages([
      {
        id: "wel-001",
        role: "assistant",
        content: welcomeMessages[currentRole],
        timestamp: "03:48"
      }
    ]);
  }, [currentRole]);

  // Scroll to bottom on updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          currentRole,
          activeBreachContext: activeContext ? activeContext.assessment : null
        })
      });

      if (!response.ok) {
        throw new Error("SentinelX Chat broker timed out.");
      }

      const data = await response.json();
      setMessages(prev => [...prev, {
        id: `ast-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: `ast-err-${Date.now()}`,
        role: "assistant",
        content: "**Alert:** The SentinelX AI assistant lost synchronization with regional database cores. Please inspect your local internet connection, or restart the system.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Quick prompt shortcuts customized for active role
  const ROOM_SHORTCUTS: Record<UserRole, { label: string; prompt: string }[]> = {
    citizen: [
      { label: "My passwords leaked, what now?", prompt: "My personal passwords were reported leaked on underground pastebins. What are the best 3 immediate, simple security steps of defense?" },
      { label: "What is a hashed password?", prompt: "Could you explain what a hashed database password is, and whether an attacker can decrypt it easily?" },
      { label: "What is Sim-swap fraud?", prompt: "What is Sim-swap fraud and how can I protect my personal banking apps from it?" }
    ],
    legal: [
      { label: "Draft Litigation Audit", prompt: "A corporate legal client suffered a data breach of 1.2 million patient credentials. Draft a 150-word litigation preservation instruction hold for their IT staff." },
      { label: "GDPR Disclosure Deadlines", prompt: "Explain the GDPR Article 33 data breach supervisor notification guidelines and exact timelines legal counsels must enforce." }
    ],
    government: [
      { label: "Summarize Volt Typhoon Risks", prompt: "Summarize the critical physical threat vectors associated with the cyber threat group Volt Typhoon targeting regional US infrastructure power grids." },
      { label: "APT Espionage Indicators", prompt: "Identify the primary indicators of compromise (IoC) seen in state-sponsored Cozy Bear APT29 spearphishing campaigns targeting diplomatic agencies." }
    ],
    enterprise: [
      { label: "DNS Exfiltration Detection Rules", prompt: "Specify target SIEM log analytical strategies or Snort rules to dynamically detect bulk DNS data exfiltration attempts over UDP." },
      { label: "MFA Exhaustion Playbook", prompt: "We are observing continuous MFA exhaustion attacks (MFA fatigue pushing) targeting on-duty IT administrators. Provide a hardening playbook." }
    ]
  };

  const handleShortcutClick = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const clearConversation = () => {
    setMessages(prev => [
      {
        id: `wel-reset-${Date.now()}`,
        role: "assistant",
        content: "### Operational Log Cleared\nSentinelX AI Assistant session recycled. Awaiting input coordinates.",
        timestamp: "03:48"
      }
    ]);
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg flex flex-col h-[560px]">
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-[#30363D] pb-3 mb-3 shrink-0">
        <div>
          <div className="flex items-center space-x-1.5 text-indigo-400">
            <Sparkles className="h-4 w-4 text-indigo-400 animate-pulse" />
            <h3 className="font-sans font-semibold text-white text-sm">Interactive AI Cyber Copilot</h3>
          </div>
          <p className="font-mono text-[9px] text-slate-400">EXPERT MITIGATION & RAG DISCOVERY AGENT [GEMINI-3.5-FLASH]</p>
        </div>

        <button
          onClick={clearConversation}
          title="Recycle Chat Session Log"
          className="p-1 px-2 bg-[#0D0F12] border border-[#30363D] rounded hover:border-red-500/40 text-slate-500 hover:text-red-400 transition-all font-mono text-[9.5px] cursor-pointer flex items-center space-x-1"
        >
          <Trash2 className="h-3 w-3" />
          <span>RECYCLE</span>
        </button>
      </div>

      {/* Messages conversation window */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin select-text text-slate-300 font-sans text-xs pb-3"
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col space-y-1 max-w-[85%] ${
              msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            {/* Metadata banner */}
            <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest px-1">
              {msg.role === "user" ? "Client Payload Client" : "SentinelX AI Intelligence Core"} • {msg.timestamp}
            </span>
            {/* Body box */}
            <div
              className={`p-3 rounded-lg leading-relaxed select-text font-sans ${
                msg.role === "user"
                  ? "bg-indigo-950/40 border border-indigo-500/40 text-indigo-50 rounded-tr-none shadow shadow-indigo-950/40"
                  : "bg-[#0D0F12] border border-[#30363D] text-slate-200 rounded-tl-none"
              }`}
            >
              {/* Manual simplistic rendering of markdown headers & lists */}
              <div className="space-y-2 whitespace-pre-wrap">
                {msg.content.split("\n").map((line, idx) => {
                  if (line.startsWith("### ")) {
                    return <h4 key={idx} className="font-sans font-bold text-white text-xs pt-1.5 mt-2 border-b border-[#30363D]/40 pb-0.5">{line.substring(4)}</h4>;
                  }
                  if (line.startsWith("## ")) {
                    return <h3 key={idx} className="font-sans font-extrabold text-[#818CF8] text-sm pt-2">{line.substring(3)}</h3>;
                  }
                  if (line.startsWith("- ") || line.startsWith("* ")) {
                    return <li key={idx} className="list-disc ml-4 text-slate-300 pl-1">{line.substring(2)}</li>;
                  }
                  if (/^\d+\.\s/.test(line)) {
                    return <li key={idx} className="list-decimal ml-4 text-slate-300 pl-1">{line.replace(/^\d+\.\s/, "")}</li>;
                  }
                  return <p key={idx} className="text-slate-200 leading-normal">{line}</p>;
                })}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex flex-col space-y-1 items-start max-w-[50%] animate-pulse">
            <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">SENTINEL NET DECODER ACTIVE</span>
            <div className="bg-[#0D0F12] border border-[#30363D] p-2 rounded-lg rounded-tl-none text-[10px] text-slate-400 font-mono flex items-center space-x-2">
              <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
              <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce delay-100"></span>
              <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce delay-200"></span>
              <span>COMPILING RESPONSE MATRIX...</span>
            </div>
          </div>
        )}
      </div>

      {/* Prompts chips panel */}
      <div className="shrink-0 pt-2 border-t border-[#30363D] space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {ROOM_SHORTCUTS[currentRole]?.map((shortcut, idx) => (
            <button
              key={idx}
              onClick={() => handleShortcutClick(shortcut.prompt)}
              className="bg-[#0D0F12] hover:bg-[#1C2128] border border-[#30363D] text-[9px] font-mono text-slate-400 hover:text-indigo-400 py-1 px-2.5 rounded transition-all cursor-pointer whitespace-nowrap text-left leading-none shrink-0"
            >
              🚀 {shortcut.label}
            </button>
          ))}
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
          className="flex space-x-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your security question or mitigation payload query..."
            className="flex-1 bg-[#0D0F12] hover:bg-[#161B22] border border-[#30363D] focus:border-indigo-500 placeholder-slate-500 text-xs font-sans rounded-lg px-3 py-2 text-slate-200 outline-none"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white px-4 py-2 rounded-lg transition-all text-xs font-bold shrink-0 cursor-pointer flex items-center justify-center border border-indigo-400/20"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
