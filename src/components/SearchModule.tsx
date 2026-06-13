import React, { useState } from "react";
import { Search, AlertTriangle, ShieldCheck, HelpCircle, Activity, ChevronRight, FileText, Globe, KeyRound } from "lucide-react";
import { UserRole } from "../types";

interface SearchModuleProps {
  currentRole: UserRole;
  onTrackExposure: (assessmentDetails: any) => void;
}

export default function SearchModule({ currentRole, onTrackExposure }: SearchModuleProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"action" | "legal" | "enterprise" | "outlook">("action");

  // Preset testing assets for quick verification
  const PRESETS = [
    { label: "admin@globalcorp.com", value: "admin@globalcorp.com" },
    { label: "defense.gov", value: "defense.gov" },
    { label: "legal-ops@litigation.org", value: "legal-ops@litigation.org" },
    { label: "citizen_99@yahoo.com", value: "citizen_99@yahoo.com" }
  ];

  const handleSearch = async (targetQuery: string) => {
    if (!targetQuery) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/search-breach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: targetQuery, role: currentRole })
      });

      if (!response.ok) {
        throw new Error("CipherX Threat Broker reported a scanning timeout.");
      }

      const data = await response.json();
      setResult(data);
      onTrackExposure(data); // pipe back to main component to track list context
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Threat database connection error.");
    } finally {
      setIsLoading(false);
    }
  };

  const getSeverityBadgeClass = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-500/15 border-red-500/40 text-red-400";
      case "high": return "bg-orange-500/15 border-orange-500/45 text-orange-400";
      case "medium": return "bg-amber-500/15 border-amber-500/40 text-amber-400";
      default: return "bg-emerald-500/15 border-emerald-500/40 text-emerald-400";
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg flex flex-col space-y-4">
      <div>
        <h3 className="font-sans font-semibold text-white text-sm uppercase">CipherX AI Exposure Engine</h3>
        <p className="font-mono text-[9px] text-slate-400">SEARCH CORE REPOSITORIES & CORRELATE RISK VECTOR METRICS</p>
      </div>

      {/* Input controls */}
      <form onSubmit={(e) => { e.preventDefault(); handleSearch(query); }} className="space-y-3">
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-505" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search identities (email, username, domains, phone numbers)..."
              className="w-full bg-[#0D0F12] hover:bg-[#161B22] border border-[#30363D] focus:border-indigo-500 rounded-lg pl-9 pr-4 py-2 text-slate-200 placeholder-slate-500 text-xs font-mono select-text transition-all outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !query}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 cursor-pointer text-white font-sans font-bold text-xs py-2 px-5 rounded-lg transition-all flex items-center justify-center space-x-2 shrink-0 border border-indigo-400/20"
          >
            {isLoading ? (
              <>
                <span className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full"></span>
                <span>INTELLIGENT RUNTIME SCANNING...</span>
              </>
            ) : (
              <>
                <Activity className="h-3.5 w-3.5" />
                <span>EXECUTE SCAN</span>
              </>
            )}
          </button>
        </div>

        {/* Quick presets helper */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mr-1">OSINT Targets:</span>
          {PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => { setQuery(preset.value); handleSearch(preset.value); }}
              className="bg-[#0D0F12] hover:bg-[#1C2128] border border-[#30363D] hover:border-[#444C56] text-slate-400 hover:text-indigo-400 font-mono text-[9px] py-0.5 px-2.5 rounded transition-all cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </form>

      {/* Error state */}
      {error && (
        <div className="bg-[#0D0F12] border border-red-500/30 p-3 rounded-lg flex items-start space-x-2 text-xs text-red-400">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <p className="font-mono">{error}</p>
        </div>
      )}

      {/* Scanning status loading state */}
      {isLoading && (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg p-6 flex flex-col items-center justify-center space-y-4">
          <div className="relative flex items-center justify-center">
            <span className="absolute animate-ping inline-flex h-12 w-12 rounded-full bg-indigo-500/10"></span>
            <div className="relative h-10 w-10 rounded-full border border-indigo-550 border-t-transparent animate-spin flex items-center justify-center">
              <KeyRound className="h-4 w-4 text-indigo-400" />
            </div>
          </div>
          <div className="text-center">
            <p className="font-mono text-xs text-indigo-400 animate-pulse uppercase">RECONSTRUCTING BREACH REPOSITORIES</p>
            <p className="font-sans text-[10px] text-slate-500 mt-1">Calling Gemini to score vulnerabilities, identify APT actor correlations, and output playbook advice...</p>
          </div>
        </div>
      )}

      {/* Scan result output */}
      {result && !isLoading && (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-xl overflow-hidden flex flex-col">
          {/* Header risk readout */}
          <div className="p-4 bg-[#161B22] border-b border-[#30363D] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">ASSET SCOPE</span>
                <span className="font-sans font-bold text-white text-xs text-indigo-400">{result.query}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="bg-[#0D0F12] border border-[#30363D] px-2 py-0.5 rounded text-[10px] font-mono text-slate-400">
                  {result.assessment.anomalyClassification || "Exposed Credentials"}
                </span>
                <span className={`border px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${getSeverityBadgeClass(result.assessment.severityLabel)}`}>
                  {result.assessment.severityLabel || "MEDIUM"} Risk Index Indicator
                </span>
                {result.isLiveDataSource ? (
                  <span className="bg-emerald-950/30 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 flex items-center space-x-1 uppercase font-bold tracking-tight animate-pulse">
                    <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
                    <span>Live OSINT Active</span>
                  </span>
                ) : (
                  <span className="bg-[#1C2128]/60 border border-[#30363D] px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 flex items-center space-x-1 uppercase tracking-tight">
                    <span className="h-1.5 w-1.5 bg-slate-500 rounded-full"></span>
                    <span>Heuristic Simulation</span>
                  </span>
                )}
              </div>
            </div>

            {/* Simulated Risk Meter Gauge */}
            <div className="flex items-center space-x-3.5 bg-[#0D0F12] border border-[#30363D] px-3.5 py-1.5 rounded-lg shrink-0">
              <div className="relative h-10 w-10">
                {/* SVG Radial Meter */}
                <svg className="h-full w-full -rotate-90">
                  <circle cx="20" cy="20" r="16" fill="transparent" stroke="#1c2128" strokeWidth="3" />
                  <circle
                    cx="20" cy="20" r="16"
                    fill="transparent"
                    stroke={result.assessment.riskScore > 75 ? "#f87171" : result.assessment.riskScore > 40 ? "#fbbf24" : "#10b981"}
                    strokeWidth="3"
                    strokeDasharray={100}
                    strokeDashoffset={100 - (100 * (result.assessment.riskScore || 50)) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[11px] font-extrabold text-white">{result.assessment.riskScore}</span>
                </div>
              </div>
              <div>
                <p className="font-mono text-[8.5px] text-slate-500 uppercase leading-none">AI CALCULATED RISK</p>
                <p className="font-sans font-bold text-[10px] text-indigo-400 tracking-tight mt-1 leading-none">POSTURE RESOLVED</p>
              </div>
            </div>
          </div>

          {/* Localized seed matches warning */}
          {result.matchedBreaches && result.matchedBreaches.length > 0 && (
            <div className="bg-red-950/20 border-b border-[#30363D] p-3 flex items-start space-x-2 text-[10px]">
              <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-mono font-bold text-red-400 uppercase tracking-wide">DETECTED CRITICAL DATABASE MATCHES:</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {result.matchedBreaches.map((b: any) => (
                    <span key={b.id} className="bg-red-950/60 border border-red-500/30 text-red-300 px-2 py-0.5 rounded text-[9px] font-mono">
                      {b.title} / {b.date}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI Incident Analysis description text */}
          <div className="p-4 bg-[#0D0F12]/40 border-b border-[#30363D]">
            <h4 className="font-mono text-[9px] text-indigo-400 uppercase tracking-widest font-bold mb-1.5 flex items-center space-x-1">
              <Globe className="h-3 w-3 text-indigo-400" />
              <span>AI Core Threat Incident Analysis</span>
            </h4>
            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              {result.assessment.incidentSummary || "CipherX AI has calculated credential stuffing risk thresholds and simulated open vectors."}
            </p>
          </div>

          {/* Playbook advisory selection tabs */}
          <div className="p-4 bg-[#161B22]/10">
            <div className="flex border-b border-[#30363D] mb-3 overflow-x-auto select-none">
              <button
                onClick={() => setActiveTab("action")}
                className={`py-1.5 px-3.5 font-mono text-[10px] uppercase font-bold tracking-wider relative cursor-pointer whitespace-nowrap ${
                  activeTab === "action" ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Remediation Action Playbook</span>
                {activeTab === "action" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"></span>}
              </button>
              <button
                onClick={() => setActiveTab("legal")}
                className={`py-1.5 px-3.5 font-mono text-[10px] uppercase font-bold tracking-wider relative cursor-pointer whitespace-nowrap ${
                  activeTab === "legal" ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Legal Defense Guide</span>
                {activeTab === "legal" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"></span>}
              </button>
              <button
                onClick={() => setActiveTab("enterprise")}
                className={`py-1.5 px-3.5 font-mono text-[10px] uppercase font-bold tracking-wider relative cursor-pointer whitespace-nowrap ${
                  activeTab === "enterprise" ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Enterprise SOC Defense</span>
                {activeTab === "enterprise" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"></span>}
              </button>
              <button
                onClick={() => setActiveTab("outlook")}
                className={`py-1.5 px-3.5 font-mono text-[10px] uppercase font-bold tracking-wider relative cursor-pointer whitespace-nowrap ${
                  activeTab === "outlook" ? "text-red-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span>Risk Forecast (180d)</span>
                {activeTab === "outlook" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></span>}
              </button>
            </div>

            {/* Action contents readout */}
            <div className="py-1">
              {activeTab === "action" && (
                <div className="text-slate-300 text-xs leading-relaxed space-y-2">
                  <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
                    <p className="font-mono font-bold text-emerald-450 text-[10px] tracking-wide mb-1 flex items-center space-x-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>RECOMMENDED ACTIONS FOR CITIZENS / EMPLOYEES</span>
                    </p>
                    <p className="font-sans leading-relaxed text-slate-300">
                      {result.assessment.citizenAction || "Deploy FIDO2 security keys, rotate related credential hashes, and turn off weak password synchronization systems."}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "legal" && (
                <div className="text-slate-300 text-xs leading-relaxed space-y-2">
                  <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
                    <p className="font-mono font-bold text-indigo-400 text-[10px] tracking-wide mb-1 flex items-center space-x-1">
                      <FileText className="h-3.5 w-3.5 text-indigo-450" />
                      <span>COMPLIANCE HOLD & LEGAL EVIDENCE PREPARATION</span>
                    </p>
                    <p className="font-sans leading-relaxed text-slate-300">
                      {result.assessment.legalRemediation || "Execute a data extraction preservation order. Establish forensic timelines for state reporting compliance rules (e.g. CCPA disclosure protocols)."}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "enterprise" && (
                <div className="text-slate-300 text-xs leading-relaxed space-y-2">
                  <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
                    <p className="font-mono font-bold text-amber-500 text-[10px] tracking-wide mb-1 flex items-center space-x-1">
                      <Activity className="h-3.5 w-3.5 text-amber-400" />
                      <span>INCIDENT COMPROMISE RESPONSE PROTOCOL</span>
                    </p>
                    <p className="font-sans leading-relaxed text-slate-300">
                      {result.assessment.enterpriseResponse || "Invalidate active session tokens on IAM provider. Perform log inspection on network boundary egress streams."}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "outlook" && (
                <div className="text-slate-300 text-xs leading-relaxed space-y-2">
                  <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
                    <p className="font-mono font-bold text-red-400 text-[10px] tracking-wide mb-1 flex items-center space-x-1">
                      <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
                      <span>EXPOSURE FORECASTING & TREND VECTOR MAPPING</span>
                    </p>
                    <p className="font-sans leading-relaxed text-slate-300">
                      {result.assessment.predictiveOutlook || "High probability of correlation attacks mapping harvested usernames across secondary financial systems."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
