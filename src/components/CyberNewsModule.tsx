import React, { useState, useEffect } from "react";
import { Terminal, ShieldAlert, Skull, Key, Server, Search, Radio, ChevronRight, Newspaper, Globe, Sparkles, ExternalLink, Zap, Lock, AlertTriangle } from "lucide-react";
import { playPingTone, playSuccessChime } from "../utils/audio";

// Mock Data for Dark Web Forums & Underground Markets
const FORUM_MOCK_DATA = [
  {
    id: "dw-leak-01",
    forum: "BreachForums",
    actor: "GigaLeak_Broker",
    date: "2026-06-07",
    category: "Credential Dump",
    title: "1.4 Billion Public Records Combo dump v3.8 - Decrypted MD5",
    leakedData: "Hashed Emails, Plaintext Passwords, Phone Coordinates, Zip Codes",
    relevance: "Global stuffing lists, critical citizens exposure impact.",
    severity: "critical",
    recordsCount: 148902194
  },
  {
    id: "dw-leak-02",
    forum: "Exploit.in",
    actor: "NetRunner_APT",
    date: "2026-06-04",
    category: "Network Access",
    title: "Active Directory broker access to high-tier insurance node in Sweden",
    leakedData: "Active Domain Controller credentials, internal network routes, software invoices",
    relevance: "Ransomware targeting vector, corporate litigation risk.",
    severity: "high",
    recordsCount: 42000
  },
  {
    id: "dw-leak-03",
    forum: "XSS.is",
    actor: "ZeroByte",
    date: "2026-06-01",
    category: "Exploit / Zero-Day",
    title: "Kernel privilege escalation exploit targeting legal client workspace software",
    leakedData: "RCE source code, target platform descriptors, memory injection instructions",
    relevance: "Defensive patch urgency: Extreme. Legal firm breach vector.",
    severity: "critical",
    recordsCount: 0
  },
  {
    id: "dw-leak-04",
    forum: "Dread Marketplace",
    actor: "Crypt_Vendor",
    date: "2026-05-29",
    category: "Financial Logs",
    title: "Exfiltrated consumer transaction database mapping BTC transfers",
    leakedData: "Full corporate names, blockchain hash targets, bank statements, associated email domains",
    relevance: "Tax auditing exposure, executive target tracking.",
    severity: "medium",
    recordsCount: 89000
  }
];

// Mock Data for Security News and Active Attacks
const CYBER_NEWS_MOCK_DATA = [
  {
    id: "news-01",
    title: "Ransomware Strike Cripples Crucial Healthcare Data Conduit",
    source: "Cyber-Defense Grid",
    timestamp: "8 minutes ago",
    summary: "A persistent BlackCat ransomware breakout has targeting key clearinghouse services, forcing major hospital nodes to revert to manual telemetry logs.",
    category: "Ransomware",
    riskLevel: "CRITICAL",
    impact: "Severe operational disruption, temporary system shutdowns across hospital clusters.",
    vector: "Compromised RDP administrative endpoint",
    recommendation: "Deploy immediate multi-factor authentication locks on all administrative Remote Desktop ports."
  },
  {
    id: "news-02",
    title: "Major Hypervisor Zero-Day Bypass Exploited in the Wild",
    source: "Zero-Day Index",
    timestamp: "1 hour ago",
    summary: "State-sponsored threat cells are actively leveraging a memory pool corruption loophole to cross hypervisor parameters from isolated guest machines.",
    category: "Zero-Day CVE",
    riskLevel: "HIGH",
    impact: "Unchecked virtual machine escape, access to host kernel storage buffers.",
    vector: "VGA emulation vulnerability",
    recommendation: "Instantly update virtual environment host hypervisors to patch version 12.8.4."
  },
  {
    id: "news-03",
    title: "Over 50,000 Corporate Mail Accounts Compromised in Targeted OAuth Campaign",
    source: "PhishRegistry",
    timestamp: "4 hours ago",
    summary: "Systematic multi-phase spearphishing emails bait victims into granting security permission tokens to a fake administrative calendar workspace.",
    category: "Cloud Phishing",
    riskLevel: "HIGH",
    impact: "Perpetual background inbox skimming, email authentication bypasses.",
    vector: "Insecure OAuth Permission Flow Applications",
    recommendation: "Audit and immediately revoke illicit application permissions under Entra ID admin dashboards."
  },
  {
    id: "news-04",
    title: "Critical Ingestion Bug Found in Key Open-Source Logging Libraries",
    source: "CVE Registry Core",
    timestamp: "12 hours ago",
    summary: "An input validation failure in standard message parsing libraries lets unauthenticated remote operators execute arbitrary commands with administrative host privileges.",
    category: "RCE Vulnerability",
    riskLevel: "CRITICAL",
    impact: "Total server custody takeovers, horizontal network scanning pivots.",
    vector: "Format String Ingestion Parameters",
    recommendation: "Recompile binary builds incorporating logging flag overrides or upgrade runtime SDK structures."
  }
];

export default function CyberNewsModule() {
  const [selectedLeak, setSelectedLeak] = useState<any>(FORUM_MOCK_DATA[0]);
  const [selectedNews, setSelectedNews] = useState<any>(CYBER_NEWS_MOCK_DATA[0]);
  const [forumQuery, setForumQuery] = useState("");
  const [newsQuery, setNewsQuery] = useState("");
  const [subModule, setSubModule] = useState<"news" | "dw">("news");
  const [activePlaybook, setActivePlaybook] = useState<string | null>(null);

  // Play audio chimes inside user workspace
  const handleSelectLeak = (leak: any) => {
    setSelectedLeak(leak);
    playPingTone();
  };

  const handleSelectNews = (news: any) => {
    setSelectedNews(news);
    setActivePlaybook(null);
    playPingTone();
  };

  const generatePlaybook = () => {
    setActivePlaybook(`[PLAYBOOK - DISPATCHED] CIPHERX SEC-OPS TASKFORCE CODE ${selectedNews.riskLevel}
--------------------------------------------------------------------------------
1. TARGET VECTOR BLOCKING:
   - Identify: "${selectedNews.vector}"
   - Execute internal command block:
     $ iptables -A INPUT -p tcp --dport 3389 -j DROP -m comment --comment "BLOCK_EXPLOIT"
   
2. MITIGATION RULESETS:
   - Run automatic container sanitization:
     $ cipherx-agent --remediate-node --cve-patch "${selectedNews.category}"
   
3. RECOVERY METRIC CHECK:
   - Recommendation Guideline: "${selectedNews.recommendation}"
   - Re-enable packet level monitoring streams immediately.`);
    playSuccessChime();
  };

  const filteredLeaks = FORUM_MOCK_DATA.filter(leak =>
    leak.title.toLowerCase().includes(forumQuery.toLowerCase()) ||
    leak.forum.toLowerCase().includes(forumQuery.toLowerCase()) ||
    leak.category.toLowerCase().includes(forumQuery.toLowerCase())
  );

  const filteredNews = CYBER_NEWS_MOCK_DATA.filter(news =>
    news.title.toLowerCase().includes(newsQuery.toLowerCase()) ||
    news.category.toLowerCase().includes(newsQuery.toLowerCase()) ||
    news.summary.toLowerCase().includes(newsQuery.toLowerCase())
  );

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 shadow-xl space-y-5 text-left col-span-1 lg:col-span-12">
      
      {/* Header and Sub-tab switcher */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#30363D]/60 pb-4 gap-4">
        <div>
          <h3 className="font-sans font-extrabold text-white text-sm uppercase flex items-center space-x-2">
            <Newspaper className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
            <span>Live Threat Feed & Dark Web Intelligence Hub</span>
          </h3>
          <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">
            COMBINED LIVE ATTACK OUTBREAK REGISTER & REPUTATION LEAK FEED
          </p>
        </div>

        {/* Toggle between Live Threat News and Dark Web Forum Intel */}
        <div className="flex bg-[#0D0F12] border border-[#30363D] p-1 rounded-lg text-[10px] font-mono select-none">
          <button
            onClick={() => { setSubModule("news"); playPingTone(); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all uppercase flex items-center space-x-1.5 ${
              subModule === "news"
                ? "bg-indigo-600 border border-indigo-400/20 text-white"
                : "text-slate-400 hover:text-slate-205 cursor-pointer"
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span>Global Outbreaks & News ({CYBER_NEWS_MOCK_DATA.length})</span>
          </button>
          <button
            onClick={() => { setSubModule("dw"); playPingTone(); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all uppercase flex items-center space-x-1.5 ${
              subModule === "dw"
                ? "bg-red-955 border border-red-500/30 text-red-400"
                : "text-slate-400 hover:text-slate-205 cursor-pointer"
            }`}
          >
            <Skull className="h-3.5 w-3.5 shrink-0" />
            <span>Dark Web Listings ({FORUM_MOCK_DATA.length})</span>
          </button>
        </div>
      </div>

      {subModule === "news" ? (
        /* ======================== SUBMODULE 1: SECURITY OUTBREAK NEWS ======================== */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#0D0F12]/30 border border-[#30363D]/40 p-3 rounded-lg">
            <span className="font-mono text-[10.5px] text-slate-400 font-semibold uppercase flex items-center space-x-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
              <span>DYNAMIC SEC-ALERT METRIC RADAR ACTIVE</span>
            </span>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={newsQuery}
                onChange={(e) => setNewsQuery(e.target.value)}
                placeholder="Search active zero-days..."
                className="w-full bg-[#0D0F12] border border-[#30363D] hover:border-indigo-501 focus:border-indigo-500 rounded px-8 py-1 text-slate-200 placeholder-slate-500 text-[11px] font-mono outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* News Articles List */}
            <div className="lg:col-span-6 space-y-3 max-h-[420px] overflow-y-auto pr-2">
              {filteredNews.length === 0 ? (
                <div className="bg-[#0D0F12]/50 border border-[#30363D]/65 rounded-xl p-8 text-center text-slate-500 text-xs font-mono uppercase">
                  <span>No incident alerts match search filter query.</span>
                </div>
              ) : (
                filteredNews.map((news) => {
                  const isSelected = selectedNews?.id === news.id;
                  return (
                    <button
                      key={news.id}
                      onClick={() => handleSelectNews(news)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col space-y-2 relative overflow-hidden ${
                        isSelected
                          ? "bg-[#0D0F12] border-indigo-500/70 shadow-lg shadow-indigo-550/5"
                          : "bg-[#0D0F12]/30 hover:bg-[#1C2128]/70 border-[#30363D]"
                      }`}
                    >
                      {/* Alert Side bar color indicator */}
                      <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                        news.riskLevel === "CRITICAL" ? "bg-red-500" : "bg-orange-400"
                      }`} />

                      <div className="flex items-center justify-between pl-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded font-extrabold tracking-widest ${
                            news.riskLevel === "CRITICAL"
                              ? "bg-red-950/60 border border-red-500/30 text-red-400"
                              : "bg-orange-950/60 border border-orange-500/20 text-orange-400"
                          }`}>
                            {news.riskLevel} IMPACT
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">{news.timestamp}</span>
                        </div>
                        <span className="font-mono text-[9px] text-slate-500">{news.source}</span>
                      </div>

                      <h4 className="font-sans font-bold text-white text-xs pl-1 leading-snug tracking-tight hover:text-indigo-3 w-full">
                        {news.title}
                      </h4>

                      <p className="font-sans text-[11px] text-slate-400 leading-normal line-clamp-2 pl-1">
                        {news.summary}
                      </p>

                      <div className="flex items-center justify-between font-mono text-[9px] text-slate-500 pl-1">
                        <span>Category: <span className="text-slate-300 font-semibold">{news.category}</span></span>
                        <span className="text-indigo-400 flex items-center space-x-0.5">
                          <span>Inspect Playbook</span>
                          <ChevronRight className="h-3 w-3 shrink-0" />
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* News Article Detail and Active Containment action */}
            <div className="lg:col-span-6 bg-[#0D0F12] border border-[#30363D] rounded-xl p-5 flex flex-col justify-between space-y-4">
              {selectedNews ? (
                <div className="space-y-4 text-xs font-mono">
                  <div className="border-b border-[#30363D] pb-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-widest text-[#38BDF8] uppercase flex items-center space-x-1.5">
                        <Globe className="h-3.5 w-3.5" />
                        <span>OUTBREAK NEWS DOSSIER</span>
                      </span>
                      <span className="text-slate-500 text-[10px]">{selectedNews.timestamp}</span>
                    </div>
                    <h4 className="font-sans font-bold text-slate-100 text-sm mt-2">{selectedNews.title}</h4>
                  </div>

                  <div className="space-y-3.5 font-mono text-[11px]">
                    <div>
                      <span className="text-slate-500 uppercase block text-[8px] font-bold tracking-widest">INCIDENT SUMMARY</span>
                      <p className="text-slate-350 leading-relaxed font-sans">{selectedNews.summary}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 bg-[#161B22]/50 border border-[#30363D]/40 p-3 rounded-lg">
                      <div>
                        <span className="text-slate-500 uppercase block text-[8px] font-bold tracking-widest">THREAT CATEGORY</span>
                        <span className="text-indigo-400 font-semibold block mt-0.5">{selectedNews.category}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 uppercase block text-[8px] font-bold tracking-widest">IMPACT SEVERITY</span>
                        <span className={`font-semibold block mt-0.5 ${
                          selectedNews.riskLevel === "CRITICAL" ? "text-red-400" : "text-orange-400"
                        }`}>{selectedNews.riskLevel} VECTOR</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 uppercase block text-[8px] font-bold tracking-widest">ATTACK VECTOR GATEWAY</span>
                      <p className="text-slate-300 font-semibold">{selectedNews.vector}</p>
                    </div>

                    <div>
                      <span className="text-slate-500 uppercase block text-[8px] font-bold tracking-widest">CONTAINMENT REC</span>
                      <p className="text-emerald-450 leading-relaxed">{selectedNews.recommendation}</p>
                    </div>
                  </div>

                  {/* Playbook Generator Interface */}
                  <div className="space-y-2">
                    <button
                      onClick={generatePlaybook}
                      className="w-full bg-[#161B22] hover:bg-[#1C2128] border border-[#30363D] hover:border-indigo-500/50 text-indigo-400 py-2 rounded-lg font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center space-x-2 shadow-inner"
                    >
                      <Terminal className="h-4 w-4 animate-pulse" />
                      <span>Generate Automated Containment Playbook</span>
                    </button>

                    {activePlaybook && (
                      <pre className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-3 text-[9.5px] font-mono text-emerald-400 overflow-x-auto select-all leading-relaxed max-h-[160px] text-left">
                        {activePlaybook}
                      </pre>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center h-full text-slate-500">
                  <Newspaper className="h-8 w-8 text-slate-700 mb-2" />
                  <p className="font-mono text-xs">Select a live cyberattack outbreak to inspect.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ======================== SUBMODULE 2: DARK WEB CREDENTIAL LEAKS ======================== */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#0D0F12]/30 border border-[#30363D]/40 p-3 rounded-lg">
            <span className="font-mono text-[10.5px] text-red-400 font-semibold uppercase flex items-center space-x-1.5">
              <Skull className="h-4 w-4 text-red-500 animate-pulse" />
              <span>LIVE ON-ION FORUM INTERCEPT SIGNAL</span>
            </span>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={forumQuery}
                onChange={(e) => setForumQuery(e.target.value)}
                placeholder="Filter onion threads..."
                className="w-full bg-[#0D0F12] border border-[#30363D] hover:border-indigo-501 focus:border-indigo-500 rounded px-8 py-1 text-slate-200 placeholder-slate-500 text-[11px] font-mono outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Forum Leaks List */}
            <div className="lg:col-span-6 space-y-3.5 max-h-[420px] overflow-y-auto pr-2">
              {filteredLeaks.map(leak => {
                const isSelected = selectedLeak && selectedLeak.id === leak.id;
                return (
                  <button
                    key={leak.id}
                    onClick={() => handleSelectLeak(leak)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col space-y-2 ${
                      isSelected 
                        ? "bg-[#0D0F12] border-red-550 shadow shadow-red-500/10" 
                        : "bg-[#0D0F12]/30 hover:bg-[#1C2128]/70 border-[#30363D]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="bg-red-950/40 border border-red-500/30 text-[8.5px] font-mono text-red-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                          {leak.forum}
                        </span>
                        <span className="text-slate-500 font-mono text-[10px]">{leak.date}</span>
                      </div>
                      <span className={`h-2 w-2 rounded-full ${
                        leak.severity === "critical" ? "bg-red-500 animate-pulse" : "bg-orange-455"
                      }`}></span>
                    </div>
                    <h4 className="font-sans font-bold text-slate-200 text-xs tracking-tight line-clamp-1">{leak.title}</h4>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>Broker: <span className="text-slate-300 font-semibold">{leak.actor}</span></span>
                      <span>Category: <span className="text-indigo-400 font-semibold">{leak.category}</span></span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Onion thread details inspector panel */}
            <div className="lg:col-span-6 bg-[#0D0F12] border border-[#30363D] rounded-xl p-5 flex flex-col justify-between space-y-4">
              {selectedLeak ? (
                <div className="space-y-4 text-xs font-mono">
                  <div className="border-b border-[#30363D] pb-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-widest text-red-400 uppercase flex items-center space-x-1">
                        <span>LEAKED ARCHIVE INTEGRITY DECRYPTION</span>
                      </span>
                      <Terminal className="h-4 w-4 text-red-400" />
                    </div>
                    <h4 className="font-sans font-bold text-slate-100 text-sm mt-2">{selectedLeak.title}</h4>
                  </div>

                  <div className="space-y-3 font-mono text-[11px]">
                    <div className="grid grid-cols-2 gap-2 bg-[#161B22]/30 border border-[#30363D]/40 p-2.5 rounded-lg">
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] font-bold">FORUM BOARD</span>
                        <span className="text-red-400 font-bold block mt-0.5">{selectedLeak.forum}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] font-bold">REPORTED BY</span>
                        <span className="text-amber-400 font-bold block mt-0.5">{selectedLeak.actor}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] font-bold">EXPOSURE VECTOR</span>
                        <span className="text-slate-300 block mt-0.5">{selectedLeak.category}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] font-bold">DECIMA ENTRIES</span>
                        <span className="text-slate-300 block mt-0.5">{selectedLeak.recordsCount > 0 ? selectedLeak.recordsCount.toLocaleString() : "Exploit Code Only"}</span>
                      </div>
                    </div>

                    <div className="bg-[#161B22]/40 border border-[#30363D] rounded p-2.5 text-left">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold tracking-wider mb-1.5">RAW DATA EXPOSURES TYPE</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLeak.leakedData.split(", ").map((t: string, idx: number) => (
                          <span key={idx} className="bg-[#0D0F12] border border-[#30363D] text-slate-300 text-[9.5px] font-mono py-0.5 px-2 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider font-bold">RELEVANCE IMPACT ANALYSIS</span>
                      <p className="text-[11px] text-slate-300 leading-normal font-sans">{selectedLeak.relevance}</p>
                    </div>
                  </div>

                  {/* Sample stolen credentials segment */}
                  <div className="border border-red-500/20 bg-red-950/5 rounded p-3 text-[9.5px] font-mono text-slate-400 space-y-1.5 select-all">
                    <p className="text-red-400 font-bold border-b border-red-500/20 pb-1.5 uppercase tracking-wider text-[8px] flex items-center justify-between">
                      <span>Underground Database Dump Slice Sample</span>
                      <Lock className="h-3.5 w-3.5" />
                    </p>
                    <div className="space-y-1">
                      <p><span className="text-slate-650">Row 001:</span> admin_corp@netsec-org.com:$2y$12$K.Sg... [EXPOSED]</p>
                      <p><span className="text-slate-650">Row 002:</span> operations-operator-lead@vault.netf:cl0udG@rd99 [PLAINTEXT]</p>
                      <p><span className="text-slate-650">Row 003:</span> root_endpoint@terminal-broker.se:067f5... [SHA-256]</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center h-full text-slate-500">
                  <Skull className="h-8 w-8 text-slate-700 mb-2" />
                  <p className="font-mono text-xs">Select a dark web forum thread to inspect.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Visual background elements */}
      <div className="flex items-center justify-between font-mono text-[9px] text-slate-600 bg-[#0D0F12] border border-[#30363D]/40 p-2.5 rounded-lg select-none">
        <span>INTERCEPTOR TELEMETRY INTEGRATIONS: CYBER RESISTANCE FEEDS</span>
        <span className="flex items-center space-x-1 text-indigo-400">
          <Sparkles className="h-3 w-3 animate-pulse text-indigo-400" />
          <span>REAL-TIME ENCRYPTED DECRYPTION HOSTS CONFIGURED</span>
        </span>
      </div>

    </div>
  );
}
