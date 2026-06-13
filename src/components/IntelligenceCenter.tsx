import React, { useState, useEffect } from "react";
import { RefreshCw, Cpu, Globe, Radio, ShieldAlert, CheckCircle, AlertTriangle, ShieldCheck, ArrowRight, Activity } from "lucide-react";

interface MonitorHeaders {
  hsts: boolean;
  csp: boolean;
  xfo: boolean;
  xcto: boolean;
}

interface MonitorResult {
  status: "online" | "offline";
  resolvedUrl: string;
  statusCode: number;
  statusText: string;
  latency: number;
  server: string;
  contentType: string;
  securityScore: number;
  https: boolean;
  headers: MonitorHeaders;
  phishingStatus?: {
    isPhishing: boolean;
    checked: boolean;
    source: string;
    details: string;
  };
  error?: string;
}

const PRESET_SITES = [
  { label: "Google Core", url: "google.com" },
  { label: "GitHub Cloud", url: "github.com" },
  { label: "Cloudflare", url: "cloudflare.com" },
  { label: "httpbin (HTTP)", url: "http://httpbin.org/status/200" }
];

const THREAT_ACTORS_MOCK = [
  {
    id: "ta-1",
    name: "Cozy Bear (APT29)",
    origin: "Russian Fed",
    targetSector: "Diplomatic, Government, Defense contractors",
    motivation: "Sovereign Espionage",
    tactic: "Elite spearphishing, unauthenticated API bypasses, stealth lateral movement via cloud integrations."
  },
  {
    id: "ta-2",
    name: "Volt Typhoon",
    origin: "China Nexus",
    targetSector: "US Port operators, Telecomm servers, water routing SCADA",
    motivation: "Geopolitical Sabotage Preparation",
    tactic: "'Living Off The Land' using administrative shells. Evades heuristic monitoring by mimicking actual users."
  },
  {
    id: "ta-3",
    name: "Lazarus Syndicate",
    origin: "North Korea",
    targetSector: "Cross-chain DeFi bridges, corporate crypto nodes, banks",
    motivation: "State Revenue Harvesting",
    tactic: "Highly convincing LinkedIn recruiter phishing vectors, Trojanized wallets, state-level cryptojacking."
  }
];

export default function IntelligenceCenter() {
  const [monitorUrl, setMonitorUrl] = useState("google.com");
  const [monitorLoading, setMonitorLoading] = useState(false);
  const [monitorResult, setMonitorResult] = useState<MonitorResult | null>(null);
  const [selectedActor, setSelectedActor] = useState<any>(THREAT_ACTORS_MOCK[0]);

  const handleMonitorSite = async (target: string) => {
    if (!target.trim()) return;
    setMonitorLoading(true);
    try {
      const response = await fetch("/api/monitor-site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target })
      });
      if (!response.ok) {
        throw new Error("Monitoring API subsystem refused request validation.");
      }
      const data: MonitorResult = await response.json();
      setMonitorResult(data);
    } catch (err: any) {
      console.error(err);
      setMonitorResult({
        status: "offline",
        resolvedUrl: target,
        statusCode: 0,
        statusText: "Connection Handshake Aborted",
        latency: 0,
        server: "N/A",
        contentType: "N/A",
        securityScore: 0,
        https: target.toLowerCase().startsWith("https://"),
        headers: { hsts: false, csp: false, xfo: false, xcto: false },
        error: "Server monitoring pipeline reported connection timeout."
      });
    } finally {
      setMonitorLoading(false);
    }
  };

  useEffect(() => {
    handleMonitorSite("google.com");
  }, []);

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Real-Time Website Monitoring System */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div>
            <h3 className="font-sans font-semibold text-white text-sm uppercase flex items-center space-x-1.5">
              <Radio className={`h-4 w-4 text-emerald-400 ${monitorLoading ? 'animate-spin' : 'animate-pulse'}`} />
              <span>Real-Time Website Monitor</span>
            </h3>
            <p className="font-mono text-[9px] text-gray-500">ACTIVE STATUS, CONNECTION LATENCY & HOST SECURITY AUDITOR</p>
          </div>

          <div className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-3.5 space-y-4">
            <div className="space-y-2">
              <span className="text-[9px] font-mono font-bold uppercase text-slate-500 block">Enter Target Protocol or Domain URL</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={monitorUrl}
                  onChange={(e) => setMonitorUrl(e.target.value)}
                  placeholder="e.g. example.com or github.com"
                  className="flex-1 bg-[#161B22] border border-[#30363D] rounded px-3 py-1.5 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-600"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleMonitorSite(monitorUrl); }}
                />
                <button
                  onClick={() => handleMonitorSite(monitorUrl)}
                  disabled={monitorLoading}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-sans font-bold text-xs px-4 py-1.5 rounded transition-all cursor-pointer flex items-center space-x-1.5 border border-indigo-400/20"
                >
                  {monitorLoading ? (
                    <RefreshCw className="h-3 w-3 animate-spin" />
                  ) : (
                    <Activity className="h-3.5 w-3.5" />
                  )}
                  <span>{monitorLoading ? "PROBING..." : "MONITOR"}</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[8.5px] font-mono uppercase text-slate-600 font-bold block">Quick Response Targets:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRESET_SITES.map((site, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setMonitorUrl(site.url);
                      handleMonitorSite(site.url);
                    }}
                    disabled={monitorLoading}
                    className="py-1 px-2 rounded border border-[#30363D] bg-[#0D0F12] hover:bg-[#1C2128] hover:border-[#444C56] transition-all text-left text-slate-300 font-mono text-[9px] cursor-pointer flex items-center justify-between"
                  >
                    <span className="truncate">{site.label}</span>
                    <ArrowRight className="h-2.5 w-2.5 text-slate-500 shrink-0 ml-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {monitorResult ? (
            <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg p-3.5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#30363D] pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className={`h-5 px-2 rounded flex items-center justify-center font-mono text-[9px] font-extrabold tracking-wider ${
                    monitorResult.status === "online" 
                      ? "bg-emerald-950/40 border border-emerald-500/30 text-emerald-400" 
                      : "bg-red-950/40 border border-red-500/30 text-red-400"
                  }`}>
                    {monitorResult.status === "online" ? "SYSTEM_ONLINE" : "SYSTEM_OFFLINE"}
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-white max-w-[190px] sm:max-w-[220px] truncate" title={monitorResult.resolvedUrl}>
                      {monitorResult.resolvedUrl}
                    </h4>
                    <span className="font-mono text-[8px] text-slate-500 block">RESOLVED PORT: {monitorResult.https ? "443 [HTTPS]" : "80 [HTTP]"}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-[8.5px] text-slate-500 block">SECURITY POLICY LEVEL</span>
                  <span className={`font-mono text-xs font-extrabold ${
                    monitorResult.securityScore >= 80 
                      ? "text-emerald-400" 
                      : monitorResult.securityScore >= 50 
                      ? "text-amber-400" 
                      : "text-red-400"
                  }`}>
                    {monitorResult.securityScore}% SSL/Header Integrity
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2 text-center">
                  <span className="font-mono text-[8px] text-slate-500 block">HTTP STATUS</span>
                  <span className="font-mono text-xs font-bold text-white block mt-0.5">
                    {monitorResult.statusCode || "N/A"}
                  </span>
                  <span className="font-mono text-[7px] text-slate-400 block truncate leading-none">
                    {monitorResult.statusText || "unresolvable"}
                  </span>
                </div>

                <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2 text-center">
                  <span className="font-mono text-[8px] text-slate-500 block">PING LATENCY</span>
                  <span className={`font-mono text-xs font-bold block mt-0.5 ${
                    monitorResult.latency < 250 
                      ? "text-emerald-400" 
                      : monitorResult.latency < 700 
                      ? "text-amber-400" 
                      : "text-red-400"
                  }`}>
                    {monitorResult.latency ? `${monitorResult.latency}ms` : "unreachable"}
                  </span>
                  <span className="font-mono text-[7px] text-slate-400 block leading-none">
                    {monitorResult.latency ? (
                      monitorResult.latency < 200 ? "FAST HOST RESPONSE" : "AVERAGE RESP"
                    ) : "GATEWAY TIMEOUT"}
                  </span>
                </div>

                <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2 text-center">
                  <span className="font-mono text-[8px] text-slate-500 block">WEB SERVER INF</span>
                  <span className="font-mono text-xs font-bold text-slate-200 block mt-0.5 truncate" title={monitorResult.server}>
                    {monitorResult.server}
                  </span>
                  <span className="font-mono text-[7px] text-slate-500 block truncate leading-none">
                    SOFTWARE HEADER
                  </span>
                </div>

                <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2 text-center">
                  <span className="font-mono text-[8px] text-slate-500 block">CONTENT TYPE</span>
                  <span className="font-mono text-xs font-bold text-slate-200 block mt-0.5 truncate text-center" title={monitorResult.contentType}>
                    {monitorResult.contentType.split(";")[0]}
                  </span>
                  <span className="font-mono text-[7px] text-slate-500 block truncate leading-none">
                    PAYLOAD REGISTER
                  </span>
                </div>
              </div>

              <div className="bg-[#161B22] border border-[#30363D] rounded p-2.5 space-y-2">
                <span className="text-[8.5px] font-mono uppercase text-slate-400 font-bold block border-b border-[#30363D] pb-1">
                  Active Security Headers Auditing
                </span>
                
                {monitorResult.status === "offline" && monitorResult.error ? (
                  <div className="flex items-start space-x-1.5 text-xs text-red-400 bg-red-950/20 p-2 rounded border border-red-900/30 font-mono">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
                    <div>
                      <p className="font-bold">CONNECTION ERRED</p>
                      <p className="text-[10px] text-slate-300">{monitorResult.error}</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono leading-normal">
                    <div className="flex items-center justify-between p-1 px-1.5 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                      <span className="text-slate-300">HTTPS Protocol Mapping</span>
                      {monitorResult.https ? (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between p-1 px-1.5 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                      <span className="text-slate-300">Security-Transport (HSTS)</span>
                      {monitorResult.headers.hsts ? (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between p-1 px-1.5 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                      <span className="text-slate-300">Content Security (CSP)</span>
                      {monitorResult.headers.csp ? (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between p-1 px-1.5 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                      <span className="text-slate-300">Frame Sniff Safeguard (XFO)</span>
                      {monitorResult.headers.xfo ? (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 text-slate-500" />
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-[#161B22] border border-[#30363D] rounded p-2.5 space-y-2">
                <span className="text-[8.5px] font-mono uppercase text-slate-400 font-bold block border-b border-[#30363D] pb-1 flex items-center justify-between">
                  <span>OpenPhish Reputation Defenses</span>
                  <span className="text-[7px] text-indigo-400 font-semibold uppercase font-mono bg-indigo-950/40 px-1 rounded border border-indigo-500/20 px-1.5">LIVE INTEL</span>
                </span>
                
                {monitorResult.phishingStatus ? (
                  <div className={`p-2.5 rounded border font-mono ${
                    monitorResult.phishingStatus.isPhishing 
                      ? "bg-red-950/20 border-red-500/35 text-red-300"
                      : "bg-emerald-950/10 border-emerald-500/30 text-emerald-300"
                  }`}>
                    <div className="flex items-start space-x-2">
                      {monitorResult.phishingStatus.isPhishing ? (
                        <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5 animate-pulse" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      <div className="text-[10px] space-y-1">
                        <p className="font-bold uppercase tracking-wider text-white">
                          {monitorResult.phishingStatus.isPhishing ? "MALICIOUS PHISHING DETECTED" : "REPUTATION VERIFIED: SAFE"}
                        </p>
                        <p className="text-slate-300 leading-normal">{monitorResult.phishingStatus.details}</p>
                        <p className="text-[8px] text-slate-500 font-semibold uppercase">SOURCE: {monitorResult.phishingStatus.source}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] font-mono text-slate-500 italic">No reputation intelligence returned for this scan.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg py-12 px-4 flex flex-col items-center justify-center text-center">
              <Cpu className="h-8 w-8 text-slate-700 mb-2 animate-pulse" />
              <p className="font-mono text-[10px] text-slate-500">Trigger standard web pings or domain lookups above to retrieve live endpoint metrics.</p>
            </div>
          )}
        </div>

        {/* Global APT Threat Actor Dossier */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <div>
            <h3 className="font-sans font-semibold text-white text-sm uppercase">APT Incident Tracking</h3>
            <p className="font-mono text-[9px] text-gray-500">NATIONAL THREAT ACTOR REGISTER & COMPROMISE PATTERNS</p>
          </div>

          <div className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-3.5 flex flex-col h-full justify-between space-y-4">
            <div className="flex flex-col space-y-2">
              {THREAT_ACTORS_MOCK.map((actor) => (
                <button
                  key={actor.id}
                  onClick={() => setSelectedActor(actor)}
                  className={`text-left p-2.5 rounded border transition-all cursor-pointer flex items-center justify-between ${
                    selectedActor.id === actor.id
                      ? "bg-[#161B22] border-indigo-500 text-slate-100"
                      : "bg-[#0D0F12] border-[#30363D] text-slate-400 hover:bg-[#1C2128] hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="font-sans font-bold text-xs">{actor.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{actor.origin}</span>
                </button>
              ))}
            </div>

            {selectedActor && (
              <div className="bg-[#161B22] border border-[#30363D] rounded p-3 flex flex-col space-y-2.5">
                <div className="flex items-center justify-between border-b border-[#30363D] pb-1.5">
                  <span className="font-mono text-[9px] text-indigo-400 font-bold tracking-wider">TACTICAL ATTACK CAPABILITIES</span>
                  <Globe className="h-3 w-3 text-indigo-400" />
                </div>
                
                <div className="grid grid-cols-1 gap-2 text-[10.5px] font-mono">
                  <div>
                    <span className="text-slate-500 block uppercase text-[8.5px]">MOTIVATION INDEX</span>
                    <span className="text-indigo-300 font-bold">{selectedActor.motivation}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[8.5px]">PRIMARY TARGETS</span>
                    <span className="text-slate-300 leading-tight block">{selectedActor.targetSector}</span>
                  </div>
                  <div className="pt-1.5 border-t border-[#30363D]">
                    <span className="text-slate-500 block uppercase text-[8.5px] mb-0.5">SIGNATURE ACTIONS</span>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{selectedActor.tactic}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
