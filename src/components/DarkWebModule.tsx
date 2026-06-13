import React, { useState } from "react";
import { Terminal, ShieldX, Skull, Key, Server, Search, HelpCircle, Eye, ChevronRight } from "lucide-react";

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

export default function DarkWebModule() {
  const [selectedLeak, setSelectedLeak] = useState<any>(FORUM_MOCK_DATA[0]);
  const [forumSearchQuery, setForumSearchQuery] = useState("");

  const filteredLeaks = FORUM_MOCK_DATA.filter(leak => 
    leak.title.toLowerCase().includes(forumSearchQuery.toLowerCase()) || 
    leak.forum.toLowerCase().includes(forumSearchQuery.toLowerCase()) ||
    leak.category.toLowerCase().includes(forumSearchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div>
          <h3 className="font-sans font-semibold text-white text-sm uppercase">Dark Web Intelligence Module</h3>
          <p className="font-mono text-[9px] text-slate-400">MONITOR UNDERGROUND FORUMS, MARKETS, & ENCRYPTED TRANSFERS</p>
        </div>
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={forumSearchQuery}
            onChange={(e) => setForumSearchQuery(e.target.value)}
            placeholder="Filter underground listings..."
            className="w-full bg-[#0D0F12] hover:bg-[#161B22] border border-[#30363D] focus:border-indigo-500 rounded-md pl-8 pr-3 py-1 text-slate-300 placeholder-slate-500 text-[11px] font-mono outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Real-time Leak Feed List */}
        <div className="lg:col-span-7 flex flex-col space-y-2 max-h-[380px] overflow-y-auto pr-1">
          {filteredLeaks.map(leak => {
            const isSelected = selectedLeak && selectedLeak.id === leak.id;
            return (
              <button
                key={leak.id}
                onClick={() => setSelectedLeak(leak)}
                className={`text-left p-3 rounded-lg border transition-all cursor-pointer flex flex-col space-y-2 ${
                  isSelected 
                    ? "bg-[#0D0F12] border-indigo-555 shadow shadow-indigo-500/10" 
                    : "bg-[#0D0F12]/40 hover:bg-[#1C2128] border-[#30363D]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="bg-red-950 border border-red-500/30 text-[9px] font-mono text-red-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                      {leak.forum}
                    </span>
                    <span className="text-slate-500 font-mono text-[10px]">{leak.date}</span>
                  </div>
                  <span className={`h-2 w-2 rounded-full ${
                    leak.severity === "critical" ? "bg-red-500 animate-pulse" : leak.severity === "high" ? "bg-orange-400" : "bg-amber-400"
                  }`}></span>
                </div>
                <h4 className="font-sans font-bold text-slate-200 text-xs tracking-tight line-clamp-1">{leak.title}</h4>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Actor: <span className="text-slate-300">{leak.actor}</span></span>
                  <span>Type: <span className="text-indigo-400">{leak.category}</span></span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Leak Explorer Detail Panel */}
        <div className="lg:col-span-5 bg-[#0D0F12] border border-[#30363D] rounded-lg p-4 flex flex-col justify-between">
          {selectedLeak ? (
            <div className="space-y-4">
              <div className="border-b border-[#30363D] pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">LEAKED ARCHIVE DECRYPTION</span>
                  <Terminal className="h-4 w-4 text-indigo-400" />
                </div>
                <h4 className="font-sans font-bold text-white text-xs mt-1.5">{selectedLeak.title}</h4>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div>
                    <span className="text-slate-500 block uppercase">FORUM BOARD</span>
                    <span className="text-red-400 font-bold">{selectedLeak.forum}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">REPORTED BY</span>
                    <span className="text-amber-400 font-bold">{selectedLeak.actor}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">EXPOSURE VECTOR</span>
                    <span className="text-slate-300">{selectedLeak.category}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">RECORD ENTRIES</span>
                    <span className="text-slate-303">{selectedLeak.recordsCount > 0 ? selectedLeak.recordsCount.toLocaleString() : "Exploit Code Only"}</span>
                  </div>
                </div>

                <div className="bg-[#161B22] border border-[#30363D] rounded p-2 text-left">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold tracking-wider mb-1">STOLEN DATA TYPES SCHEMA</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedLeak.leakedData.split(", ").map((t: string, idx: number) => (
                      <span key={idx} className="bg-[#0D0F12] border border-[#30363D] text-slate-300 text-[9px] font-mono py-0.5 px-2 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider font-bold">RELEVANCE & EXPOSURE THRESHOLD</span>
                  <p className="text-[11px] text-slate-300 leading-normal">{selectedLeak.relevance}</p>
                </div>
              </div>

              {/* Sample credentials mock */}
              <div className="border border-[#30363D] bg-[#161B22]/60 rounded p-2 text-[9px] font-mono text-slate-400 space-y-1.5 select-all">
                <p className="text-indigo-400 font-bold border-b border-[#30363D]/60 pb-1 uppercase tracking-widest text-[8px]">Underground File Sample Slice</p>
                <div className="space-y-0.5">
                  <p><span className="text-slate-600">Row 001:</span> admin@globalcorp.com:$2y$12$R.Sgq9... [EXPOSED]</p>
                  <p><span className="text-slate-600">Row 002:</span> dev-ops@server.net:cl0udpa$$99** [PLAINTEXT]</p>
                  <p><span className="text-slate-600">Row 003:</span> support@securify.se:867d712e... [SHA-256]</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full text-slate-500">
              <Skull className="h-8 w-8 text-slate-700 animate-pulse mb-2" />
              <p className="font-mono text-xs">Select a dark web forum thread to inspect details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
