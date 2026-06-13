import React, { useState } from "react";
import { Search, AlertTriangle, ShieldCheck, KeyRound, Activity, Key, Calendar, Shield, ChevronRight } from "lucide-react";

interface BreachRecord {
  id: string;
  title: string;
  date: string;
  severity: string;
  exposedData: string[];
  description: string;
  source: string;
}

interface Assessment {
  riskScore: number;
  severityLabel: "critical" | "high" | "medium" | "low";
  anomalyClassification: string;
  incidentSummary: string;
  legalRemediation: string;
  citizenAction: string;
  enterpriseResponse: string;
  predictiveOutlook: string;
}

interface SearchResponse {
  query: string;
  matchedBreaches: BreachRecord[];
  assessment: Assessment;
  isLiveDataSource: boolean;
}

const PRESET_EMAILS = [
  { label: "admin@globalcorp.com", value: "admin@globalcorp.com" },
  { label: "citizen_99@yahoo.com", value: "citizen_99@yahoo.com" },
  { label: "legal-ops@litigation.org", value: "legal-ops@litigation.org" }
];

export default function EmailInspector() {
  const [emailQuery, setEmailQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"remediation" | "enterprise" | "outlook">("remediation");

  const handleVerifyBreach = async (target: string) => {
    if (!target.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/search-breach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: target, role: "citizen" })
      });

      if (!response.ok) {
        throw new Error("Sovereign Breach Broker reports analytical network congestion.");
      }

      const data: SearchResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to establish a handshaken tunnel to the breach database index.");
    } finally {
      setLoading(false);
    }
  };

  const getSeverityBadgeColor = (severity?: string) => {
    switch (severity?.toLowerCase()) {
      case "critical": return "bg-red-950/40 border-red-500/40 text-red-400";
      case "high": return "bg-orange-950/40 border-orange-500/40 text-orange-400";
      case "medium": return "bg-amber-955/20 border-amber-500/35 text-amber-400";
      default: return "bg-emerald-950/30 border-emerald-500/30 text-emerald-405";
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 shadow-lg space-y-4">
      <div>
        <h3 className="font-sans font-bold text-white text-base flex items-center space-x-2">
          <Key className="h-4.5 w-4.5 text-indigo-400" />
          <span>Email Breach & Compromise Inspector</span>
        </h3>
        <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">SUBTERRANEAN EMAIL MONITORING & CREDENTIAL STUFFING DETECTOR</p>
      </div>

      <div className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-[9px] font-mono font-bold uppercase text-slate-400 block">Enter Target Email or Corporate Identity</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">@</span>
              <input
                id="email-inspector-input"
                type="text"
                value={emailQuery}
                onChange={(e) => setEmailQuery(e.target.value)}
                placeholder="e.g. user@gmail.com, admin@globalcorp.net"
                className="w-full bg-[#161B22] border border-[#30363D] rounded-lg pl-8 pr-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-650"
                onKeyDown={(e) => { if (e.key === 'Enter') handleVerifyBreach(emailQuery); }}
              />
            </div>
            <button
              id="verify-email-btn"
              onClick={() => handleVerifyBreach(emailQuery)}
              disabled={loading || !emailQuery}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-500 text-white font-sans font-bold text-xs px-5 py-2 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 border border-indigo-400/20 shrink-0"
            >
              {loading ? (
                <span className="animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full"></span>
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
              <span>{loading ? "SEARCHING..." : "AUDIT EMAIL"}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block">Simulation Credentials:</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {PRESET_EMAILS.map((preset, index) => (
              <button
                key={index}
                onClick={() => {
                  setEmailQuery(preset.value);
                  handleVerifyBreach(preset.value);
                }}
                disabled={loading}
                className="py-1 px-2.2 rounded border border-[#30363D] bg-[#0D0F12] hover:bg-[#1C2128] hover:border-indigo-500/55 transition-all text-left text-slate-305 font-mono text-[10px] cursor-pointer truncate"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Output Card */}
      {error && (
        <div className="bg-[#0D0F12] border border-red-500/30 p-3 rounded-lg flex items-start space-x-2 text-xs text-red-500 font-mono">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Pending status state */}
      {loading && (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg p-8 flex flex-col items-center justify-center space-y-4">
          <div className="relative flex items-center justify-center">
            <span className="absolute animate-ping inline-flex h-12 w-12 rounded-full bg-indigo-500/10"></span>
            <div className="relative h-10 w-10 rounded-full border border-indigo-500 border-t-transparent animate-spin flex items-center justify-center">
              <KeyRound className="h-4 w-4 text-indigo-400" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="font-mono text-xs text-indigo-400 animate-pulse uppercase">Correlating Breach Repository Indices</p>
            <p className="font-sans text-[10px] text-slate-500 max-w-sm mx-auto">Evaluating active exposure timelines, checking Leak-Lookup datasets, and compiling defensive playbooks.</p>
          </div>
        </div>
      )}

      {/* Loaded Results Display */}
      {result && !loading && (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#30363D] pb-3 gap-3">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest leading-none">TARGET VALUE / ID</span>
                <span className="font-sans font-extrabold text-white text-xs truncate max-w-[180px] sm:max-w-xs">{result.query}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="bg-[#161B22] border border-[#30363D] px-2 py-0.5 rounded text-[8.5px] font-mono text-slate-450 uppercase">
                  {result.assessment.anomalyClassification || "Compromised Assets"}
                </span>
                <span className={`border px-2 py-0.5 rounded text-[8.5px] font-mono uppercase tracking-wider font-semibold ${getSeverityBadgeColor(result.assessment.severityLabel)}`}>
                  {result.assessment.severityLabel || "MEDIUM"} RISK THRESHOLD
                </span>
                
                {result.isLiveDataSource ? (
                  <span className="bg-emerald-950/20 border border-emerald-500/30 px-2 py-0.5 rounded text-[8.5px] font-mono text-emerald-400 flex items-center space-x-1 uppercase font-extrabold animate-pulse">
                    <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
                    <span>Leak-Lookup Active</span>
                  </span>
                ) : (
                  <span className="bg-amber-955/20 border border-amber-500/30 px-2 py-0.5 rounded text-[8.5px] font-mono text-amber-501 flex items-center space-x-1 uppercase">
                    <span>Crawl Simulation</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2 bg-[#161B22]/50 border border-[#30363D] px-3 py-1.5 rounded-lg shrink-0">
              <div className="relative h-9 w-9">
                <svg className="h-full w-full -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="transparent" stroke="#1c2128" strokeWidth="2.5" />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="transparent"
                    stroke={result.assessment.riskScore > 75 ? "#f87171" : result.assessment.riskScore > 40 ? "#fbbf24" : "#10b981"}
                    strokeWidth="2.5"
                    strokeDasharray={88}
                    strokeDashoffset={88 - (88 * (result.assessment.riskScore || 50)) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[10px] font-extrabold text-white">{result.assessment.riskScore}</span>
                </div>
              </div>
              <div className="leading-tight">
                <span className="font-mono text-[8px] text-slate-500 block uppercase">EXPOSURE RATE</span>
                <span className="font-sans font-bold text-[9px] text-indigo-400 block mt-0.5 uppercase">Threat Score</span>
              </div>
            </div>
          </div>

          {/* Database Matches Section */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Compromised Database Matches Indicated</span>
            {result.matchedBreaches && result.matchedBreaches.length > 0 ? (
              <div className="space-y-2 max-h-[140px] overflow-y-auto scrollbar-thin">
                {result.matchedBreaches.map((breach) => (
                  <div key={breach.id} className="bg-[#161B22]/60 border border-[#30363D] p-2.5 rounded-lg flex items-start space-x-2 text-[10px] font-mono justify-between">
                    <div className="space-y-1 leading-normal">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-[10.5px]">{breach.title}</span>
                        <span className="text-[8px] text-slate-500 font-bold bg-[#0D0F12] border border-[#30363D] px-1 rounded uppercase">{breach.source}</span>
                      </div>
                      <p className="text-slate-300 text-[10px] leading-relaxed select-text">{breach.description}</p>
                    </div>
                    <span className="text-[8.5px] text-slate-550 italic shrink-0 whitespace-nowrap">{breach.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#30363D] bg-[#0D0F12] p-4 rounded-lg text-center font-mono text-[10px] text-slate-500">
                <ShieldCheck className="h-5 w-5 text-emerald-450 mx-auto mb-1 opacity-70" />
                <p className="uppercase font-bold text-emerald-450">Verified Healthy Domain & Credential Index</p>
                <span className="text-[9px] block text-slate-550 mt-0.5">No immediate archived breaches found matching target identities.</span>
              </div>
            )}
          </div>

          <div className="bg-[#161B22]/40 border border-[#30363D] rounded-lg p-3">
            <span className="font-mono text-[9px] text-indigo-400 uppercase tracking-widest font-bold mb-1 block flex items-center space-x-1">
              <Shield className="h-3 w-3" />
              <span>Breach History Security Impact Incident Summary</span>
            </span>
            <p className="text-slate-350 font-sans text-xs leading-relaxed select-text">
              {result.assessment.incidentSummary || "CipherX AI did not flag active high integrity compromises on public index lists."}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex border-b border-[#30363D] select-none text-[10px] font-mono uppercase tracking-wider justify-start">
              <button
                onClick={() => setActiveTab("remediation")}
                className={`py-1.5 px-3.5 font-bold relative cursor-pointer ${
                  activeTab === "remediation" ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Immediate Remediation</span>
                {activeTab === "remediation" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"></span>}
              </button>
              <button
                onClick={() => setActiveTab("enterprise")}
                className={`py-1.5 px-3.5 font-bold relative cursor-pointer ${
                  activeTab === "enterprise" ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Enterprise Playbook</span>
                {activeTab === "enterprise" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"></span>}
              </button>
              <button
                onClick={() => setActiveTab("outlook")}
                className={`py-1.5 px-3.5 font-bold relative cursor-pointer ${
                  activeTab === "outlook" ? "text-red-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Vulnerability Forecast</span>
                {activeTab === "outlook" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></span>}
              </button>
            </div>

            <div className="bg-[#161B22]/50 p-3 rounded-lg text-xs leading-relaxed font-mono">
              {activeTab === "remediation" && (
                <div className="space-y-1 text-slate-300">
                  <p className="font-bold text-emerald-400 uppercase tracking-wide text-[9.5px]">IMMEDIATE COMPROMISE COUNTERPLAY</p>
                  <p className="text-slate-300 font-sans select-text">{result.assessment.citizenAction}</p>
                </div>
              )}
              {activeTab === "enterprise" && (
                <div className="space-y-1 text-slate-300">
                  <p className="font-bold text-amber-500 uppercase tracking-wide text-[9.5px]">INCIDENT RESPONDER SOC RECOMMENDATION</p>
                  <p className="text-slate-300 font-sans select-text">{result.assessment.enterpriseResponse}</p>
                </div>
              )}
              {activeTab === "outlook" && (
                <div className="space-y-1 text-slate-300">
                  <p className="font-bold text-red-450 uppercase tracking-wide text-[9.5px]">180-DAYS PERSISTENT THREAT OUTLOOK</p>
                  <p className="text-slate-305 font-sans select-text">{result.assessment.predictiveOutlook}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
