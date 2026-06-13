import React, { useState, useEffect } from "react";
import { RefreshCw, Radio, CheckCircle, ShieldAlert, ShieldCheck, ArrowRight, Activity, Cpu } from "lucide-react";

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
  virusTotal?: {
    checked: boolean;
    source: string;
    harmlessVotes: number;
    maliciousVotes: number;
    suspiciousVotes: number;
    undetectedVotes: number;
    reputation: number;
    categories: string[];
    isMalicious: boolean;
    details: string;
  };
  error?: string;
}

const PRESET_SITES = [
  { label: "Google", url: "google.com" },
  { label: "GitHub", url: "github.com" },
  { label: "Cloudflare", url: "cloudflare.com" },
  { label: "HttpBin Test", url: "http://httpbin.org/status/200" }
];

export default function NetworkMonitor() {
  const [monitorUrl, setMonitorUrl] = useState("google.com");
  const [monitorLoading, setMonitorLoading] = useState(false);
  const [monitorResult, setMonitorResult] = useState<MonitorResult | null>(null);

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
        error: "Server network inspection pipeline reported connection timeout."
      });
    } finally {
      setMonitorLoading(false);
    }
  };

  useEffect(() => {
    handleMonitorSite("google.com");
  }, []);

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 shadow-lg space-y-4">
      <div>
        <h3 className="font-sans font-bold text-white text-base flex items-center space-x-2">
          <Radio className={`h-4 w-4 text-emerald-450 ${monitorLoading ? 'animate-spin' : 'animate-pulse'}`} />
          <span>Real-Time Website & Network Monitor</span>
        </h3>
        <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">ACTIVE STATUS, PING LATENCY & POLICY INTEGRITY SCANNER</p>
      </div>

      <div className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-[9px] font-mono font-bold uppercase text-slate-400 block">HTTP Target Domain or Protocol URL</label>
          <div className="flex gap-2">
            <input
              id="monitor-target-input"
              type="text"
              value={monitorUrl}
              onChange={(e) => setMonitorUrl(e.target.value)}
              placeholder="e.g. google.com, test.com, play.org"
              className="flex-1 bg-[#161B22] border border-[#30363D] rounded-lg px-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-650"
              onKeyDown={(e) => { if (e.key === 'Enter') handleMonitorSite(monitorUrl); }}
            />
            <button
              id="monitor-btn"
              onClick={() => handleMonitorSite(monitorUrl)}
              disabled={monitorLoading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-500 text-white font-sans font-bold text-xs px-5 py-2 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 border border-indigo-400/20 shrink-0"
            >
              {monitorLoading ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Activity className="h-3.5 w-3.5" />
              )}
              <span>{monitorLoading ? "PROBING..." : "PROBE HOST"}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block">Quick Probe Targets:</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_SITES.map((site, index) => (
              <button
                key={index}
                onClick={() => {
                  setMonitorUrl(site.url);
                  handleMonitorSite(site.url);
                }}
                disabled={monitorLoading}
                className="py-1 px-2.2 rounded border border-[#30363D] bg-[#0D0F12] hover:bg-[#1C2128] hover:border-indigo-500/55 transition-all text-left text-slate-300 font-mono text-[10px] cursor-pointer flex items-center justify-between"
              >
                <span className="truncate">{site.label}</span>
                <ArrowRight className="h-3 w-3 text-slate-500 shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {monitorResult ? (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#30363D] pb-3 gap-3">
            <div className="flex items-start space-x-2.5">
              <div className={`h-6 px-2.5 rounded flex items-center justify-center font-mono text-[9px] font-extrabold tracking-wider shrink-0 ${
                monitorResult.status === "online" 
                  ? "bg-emerald-950/40 border border-emerald-500/30 text-emerald-400" 
                  : "bg-red-950/40 border border-red-500/30 text-red-400"
              }`}>
                {monitorResult.status === "online" ? "HOST_ONLINE" : "HOST_OFFLINE"}
              </div>
              <div className="min-w-0">
                <h4 className="font-mono text-xs font-bold text-white truncate max-w-[220px]" title={monitorResult.resolvedUrl}>
                  {monitorResult.resolvedUrl}
                </h4>
                <span className="font-mono text-[8px] text-slate-500 block uppercase">RESOLVED PORT: {monitorResult.https ? "443 [HTTPS-SSL]" : "80 [HTTP-INSECURE]"}</span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="font-mono text-[8.5px] text-slate-500 block">SECURITY HEADERS GRADE</span>
              <span className={`font-mono text-sm font-extrabold ${
                monitorResult.securityScore >= 80 
                  ? "text-emerald-400" 
                  : monitorResult.securityScore >= 50 
                  ? "text-amber-400" 
                  : "text-red-400"
              }`}>
                {monitorResult.securityScore}% Structural Safety
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2.5 text-center">
              <span className="font-mono text-[8.5px] text-slate-500 block uppercase">ST_CODE</span>
              <span className="font-mono text-xs font-bold text-white block mt-0.5">
                {monitorResult.statusCode || "---"}
              </span>
              <span className="font-mono text-[7px] text-slate-400 block truncate leading-none uppercase mt-0.5">
                {monitorResult.statusText || "offline"}
              </span>
            </div>

            <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2.5 text-center">
              <span className="font-mono text-[8.5px] text-slate-500 block uppercase">LATENCY</span>
              <span className={`font-mono text-xs font-bold block mt-0.5 ${
                monitorResult.latency < 250 
                  ? "text-emerald-400" 
                  : monitorResult.latency < 700 
                  ? "text-amber-400" 
                  : "text-red-400"
              }`}>
                {monitorResult.latency ? `${monitorResult.latency}ms` : "unresolved"}
              </span>
              <span className="font-mono text-[7px] text-slate-400 block leading-none uppercase mt-0.5">
                {monitorResult.latency ? (
                  monitorResult.latency < 200 ? "FAST HOST RECON" : "ROUTINE RESP"
                ) : "GATEWAY HOOK_ERR"}
              </span>
            </div>

            <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2.5 text-center">
              <span className="font-mono text-[8.5px] text-slate-500 block uppercase">WEB HOST ENGINE</span>
              <span className="font-mono text-xs font-bold text-slate-200 block mt-0.5 truncate" title={monitorResult.server}>
                {monitorResult.server}
              </span>
              <span className="font-mono text-[7px] text-slate-500 block truncate leading-none uppercase mt-0.5">
                SERVER SIGNATURE
              </span>
            </div>

            <div className="bg-[#161B22]/50 border border-[#30363D] rounded p-2.5 text-center">
              <span className="font-mono text-[8.5px] text-slate-500 block uppercase">CONTENT TYPE</span>
              <span className="font-mono text-xs font-bold text-slate-200 block mt-0.5 truncate" title={monitorResult.contentType}>
                {monitorResult.contentType.split(";")[0]}
              </span>
              <span className="font-mono text-[7px] text-slate-500 block truncate leading-none uppercase mt-0.5">
                ENCODING METRIC
              </span>
            </div>
          </div>

          <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-3 space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-350 font-bold block border-b border-[#30363D] pb-1.5">
              Protocol & Security Header Safeguards Auditing
            </span>
            
            {monitorResult.status === "offline" && monitorResult.error ? (
              <div className="flex items-start space-x-2 text-xs text-red-400 bg-red-950/25 p-2.5 rounded border border-red-900/40 font-mono">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
                <div>
                  <p className="font-bold uppercase tracking-wide">HANDSHAKE TERMINATED</p>
                  <p className="text-[10px] text-slate-350">{monitorResult.error}</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono leading-normal">
                <div className="flex items-center justify-between p-2 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                  <span className="text-slate-305">Secure Transport (HTTPS Mapping)</span>
                  {monitorResult.https ? (
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                  <span className="text-slate-305">HSTS (Force SSL Redirection)</span>
                  {monitorResult.headers.hsts ? (
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                  <span className="text-slate-305">Content Security Policy (CSP)</span>
                  {monitorResult.headers.csp ? (
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#0D0F12]/80 border border-[#30363D]/40">
                  <span className="text-slate-305">X-Frame-Options (Clickjack Defense)</span>
                  {monitorResult.headers.xfo ? (
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-slate-500 shrink-0" />
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-3 space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-350 font-bold block border-b border-[#30363D] pb-1.5 flex items-center justify-between">
              <span>VirusTotal Verdict & Intel Engine</span>
              <span className="text-[7.5px] text-indigo-400 font-bold uppercase font-mono bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-550/20">REAL-TIME VT APIS</span>
            </span>
            
            {monitorResult.virusTotal ? (
              <div className="space-y-3">
                <div className={`p-3 rounded border font-mono ${
                  monitorResult.virusTotal.isMalicious 
                    ? "bg-red-950/20 border-red-500/35 text-red-300"
                    : "bg-emerald-950/10 border-emerald-500/30 text-emerald-300"
                }`}>
                  <div className="flex items-start space-x-2">
                    {monitorResult.virusTotal.isMalicious ? (
                      <ShieldAlert className="h-4.5 w-4.5 text-red-400 shrink-0 mt-0.5 animate-pulse" />
                    ) : (
                      <ShieldCheck className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    <div className="text-[10px] space-y-1">
                      <p className="font-bold uppercase tracking-wider text-white">
                        {monitorResult.virusTotal.isMalicious ? "MALICIOUS OR SUSPICIOUS DIRECT VERDICT" : "REPUTATION VERDICT: SAFE"}
                      </p>
                      <p className="text-slate-300 leading-normal select-text">{monitorResult.virusTotal.details}</p>
                      <p className="text-[8px] text-slate-500 font-semibold uppercase">MONITOR_SOURCE: {monitorResult.virusTotal.source}</p>
                    </div>
                  </div>
                </div>

                {/* Score breakdown metrics */}
                <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
                  <div className="bg-[#0D0F12] border border-[#30363D] p-1.5 rounded">
                    <span className="text-[7.5px] uppercase text-slate-500 block leading-none">HARMLESS</span>
                    <span className="text-emerald-400 font-bold text-xs mt-0.5 block">{monitorResult.virusTotal.harmlessVotes}</span>
                  </div>
                  <div className="bg-[#0D0F12] border border-[#30363D] p-1.5 rounded">
                    <span className="text-[7.5px] uppercase text-slate-500 block leading-none text-red-400">MALICIOUS</span>
                    <span className={`${monitorResult.virusTotal.maliciousVotes > 0 ? "text-red-400 animate-pulse" : "text-slate-300"} font-bold text-xs mt-0.5 block`}>{monitorResult.virusTotal.maliciousVotes}</span>
                  </div>
                  <div className="bg-[#0D0F12] border border-[#30363D] p-1.5 rounded">
                    <span className="text-[7.5px] uppercase text-slate-500 block leading-none text-amber-500">SUSPICIOUS</span>
                    <span className="text-amber-500 font-bold text-xs mt-0.5 block">{monitorResult.virusTotal.suspiciousVotes}</span>
                  </div>
                  <div className="bg-[#0D0F12] border border-[#30363D] p-1.5 rounded">
                    <span className="text-[7.5px] uppercase text-slate-500 block leading-none">UNDETECTED</span>
                    <span className="text-slate-405 font-bold text-xs mt-0.5 block">{monitorResult.virusTotal.undetectedVotes}</span>
                  </div>
                </div>

                {monitorResult.virusTotal.categories.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono uppercase text-slate-500 font-bold block">Assigned Categories:</span>
                    <div className="flex flex-wrap gap-1">
                      {monitorResult.virusTotal.categories.map((cat, idx) => (
                        <span key={idx} className="bg-[#0D0F12] border border-[#30363D] text-[9px] font-mono text-slate-300 px-1.5 py-0.5 rounded capitalize">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[10px] font-mono text-slate-500 italic">Analytical signature registry validation pending...</p>
            )}
          </div>
        </div>
      ) : (
        <div className="border border-[#30363D] bg-[#0D0F12] rounded-lg py-16 px-4 flex flex-col items-center justify-center text-center">
          <Cpu className="h-8 w-8 text-slate-700 mb-2 animate-pulse" />
          <p className="font-mono text-[10px] text-slate-500 uppercase">Trigger standard host network scans above to parse live protocol parameters.</p>
        </div>
      )}
    </div>
  );
}
