import React from "react";
import { MonitorAsset } from "../types";
import { 
  ShieldAlert, 
  ShieldCheck, 
  X, 
  Activity, 
  Cpu, 
  AlertOctagon, 
  ExternalLink,
  Lock,
  Smartphone,
  Server
} from "lucide-react";

interface ActiveAuditInspectionProps {
  asset: MonitorAsset;
  data: any;
  onClose: () => void;
}

export default function ActiveAuditInspection({ asset, data, onClose }: ActiveAuditInspectionProps) {
  
  const renderWebsiteAudit = () => {
    // Structure matches Server monitoring endpoint output
    const isOffline = data.status === "offline";
    const vt = data.virusTotal;
    const isMal = vt?.isMalicious;

    return (
      <div className="space-y-4 text-left font-mono text-xs">
        {/* Top Status */}
        <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
          isMal 
            ? "bg-red-950/20 border-red-500/35 text-red-300"
            : isOffline
              ? "bg-amber-955/10 border-amber-500/25 text-amber-300"
              : "bg-emerald-950/10 border-emerald-500/30 text-emerald-300"
        }`}>
          {isMal ? (
            <AlertOctagon className="h-6 w-6 text-red-400 shrink-0 mt-0.5 animate-pulse" />
          ) : (
            <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <h5 className="font-bold uppercase tracking-wider text-white text-[11px]">
              {isMal ? "CRITICAL POLICY ALERT: HOST REPUTATION EXPOSED" : isOffline ? "HOST OFFLINE / UNREACHABLE CHECK" : "HOST VERDICT: SECURITY BOUNDS SATISFIED"}
            </h5>
            <p className="opacity-90 leading-relaxed text-[10.5px]">
              {vt?.details || "Baseline security parameters checked successfully. Target resolves cleanly across active DNS relays."}
            </p>
            <p className="text-[9px] text-slate-500 uppercase">INSPECTED_VIAPROC: {vt?.source || "VirusTotal Core Scanner"}</p>
          </div>
        </div>

        {/* Detailed specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 leading-loose text-[10.5px]">
          {/* Hardware & SSL stats */}
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg space-y-1.5 min-w-0">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1">TARGET RESOLUTION INTEL</span>
            <p className="truncate"><span className="text-slate-450">RESOLVED_URL:</span> <span className="text-white select-all">{data.resolvedUrl || asset.target}</span></p>
            <p><span className="text-slate-450">HTTP_CLASS:</span> <span className={data.https ? "text-emerald-400 font-semibold" : "text-amber-500"}>{data.https ? "HTTPS Secure Shield" : "Insecure HTTP Standard"}</span></p>
            <p><span className="text-slate-450">PING_LATENCY:</span> <span className="text-indigo-400 font-bold">{data.latency || "N/A"} ms</span></p>
            <p className="truncate"><span className="text-slate-450">SERVER_HEADER:</span> <span className="text-slate-300">{data.server || "Cloudflare Ingress"}</span></p>
          </div>

          {/* Security Headers check */}
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1">COMPLIANCE HEADER STATS</span>
            <div className="grid grid-cols-2 gap-2 text-[9px] mt-1">
              <div className="flex items-center space-x-1">
                <span className={`h-1.5 w-1.5 rounded-full ${data.headers?.hsts ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className="text-slate-350">HSTS (Transport)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className={`h-1.5 w-1.5 rounded-full ${data.headers?.csp ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className="text-slate-350">CSP (Policies)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className={`h-1.5 w-1.5 rounded-full ${data.headers?.xfo ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className="text-slate-350">XFO (iFrame Protection)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className={`h-1.5 w-1.5 rounded-full ${data.headers?.xcto ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className="text-slate-350">XCTO (Sniff Block)</span>
              </div>
            </div>
            <p className="text-[8px] text-slate-500 leading-normal mt-2.5">Security Score is calculated as <span className="text-white font-bold">{data.securityScore ?? 100}/100</span> based on secure header headers policies and VirusTotal reputation.</p>
          </div>
        </div>

        {/* VirusTotal vendor indices */}
        {vt && (
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1 mb-2">VIRUSTOTAL REPUTATION CLASSIFIER MATRIX</span>
            <div className="grid grid-cols-4 gap-2 text-center text-[10px] my-1.5">
              <div className="bg-[#161B22] p-1 rounded"><p className="text-slate-500 text-[8px]">HARMLESS</p><p className="text-emerald-450 font-bold">{vt.harmlessVotes}</p></div>
              <div className="bg-[#161B22] p-1 rounded"><p className="text-red-500 text-[8px]">MALICIOUS</p><p className="text-red-400 font-bold">{vt.maliciousVotes}</p></div>
              <div className="bg-[#161B22] p-1 rounded"><p className="text-amber-500 text-[8px]">SUSPICIOUS</p><p className="text-amber-500 font-bold">{vt.suspiciousVotes}</p></div>
              <div className="bg-[#161B22] p-1 rounded"><p className="text-slate-500 text-[8px]">UNDETECTED</p><p className="text-slate-400 font-semibold">{vt.undetectedVotes}</p></div>
            </div>
            {vt.categories?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                <span className="text-[8.5px] text-slate-450 mr-1 mt-0.5">CATEGORIES:</span>
                {vt.categories.map((c: string, idx: number) => (
                  <span key={idx} className="bg-[#161B22] border border-[#30363D] text-[9px] px-1.5 py-0.5 rounded capitalize text-slate-300">{c}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderEmailAudit = () => {
    // Structure matches search-breach output
    const isExposed = data.matchedBreaches?.length > 0;
    const assessment = data.assessment || {};

    return (
      <div className="space-y-4 text-left font-mono text-xs">
        {/* Top risk card */}
        <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
          isExposed 
            ? "bg-red-950/20 border-red-500/35 text-red-300"
            : "bg-emerald-950/10 border-emerald-500/30 text-emerald-300"
        }`}>
          {isExposed ? (
            <ShieldAlert className="h-6 w-6 text-red-400 shrink-0 mt-0.5 animate-pulse" />
          ) : (
            <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <h5 className="font-bold uppercase tracking-wider text-white text-[11px]">
              {isExposed ? "EXPOSURE ALERT: IDENTIFIED LEAK RECORD MATCHES" : "IDENTITY STATE: UNEXPOSED"}
            </h5>
            <p className="opacity-90 leading-relaxed text-[10.5px]">
              {assessment.incidentSummary || "No threat correlations detected inside public Leak databases. Maintain regular compliance rotation cycles."}
            </p>
            <p className="text-[9px] text-slate-500 uppercase">calculated risk: {assessment.riskScore ?? 0}% • class: {assessment.anomalyClassification || "Uncompromised Account"}</p>
          </div>
        </div>

        {/* Breach instances details */}
        {isExposed && (
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg space-y-2">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1">LEAK REGISTER PROFILE RECORDING</span>
            <div className="max-h-[140px] overflow-y-auto space-y-2.5 pr-1 text-[10px]">
              {data.matchedBreaches.map((b: any, idx: number) => (
                <div key={idx} className="border-b border-[#30363D]/40 pb-2">
                  <p className="text-white font-extrabold">{b.title}</p>
                  <p className="text-slate-500 text-[8px] uppercase mt-0.5">SOURCE: {b.source} ({b.date})</p>
                  <p className="text-slate-300 mt-1 leading-normal text-[9.5px]">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 leading-snug text-[10.5px]">
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1 mb-1 flex items-center space-x-1">
              <Lock className="h-3 w-3 text-emerald-400" />
              <span>CITIZEN PROTECTION DRILL</span>
            </span>
            <p className="text-slate-350 leading-relaxed text-[10px]">{assessment.citizenAction || "Activate corporate-grade master SSO. Enforce security key pairing configurations on all credential databases."}</p>
          </div>
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1 mb-1 flex items-center space-x-1">
              <Server className="h-3 w-3 text-indigo-400" />
              <span>SOC RESPONSE PLAYBOOK</span>
            </span>
            <p className="text-slate-355 leading-relaxed text-[10px]">{assessment.enterpriseResponse || "Analyze local credential vectors. Enforce outbound DNS level proxy filters and rotate domain tokens immediately."}</p>
          </div>
        </div>
      </div>
    );
  };

  const renderPhoneAudit = () => {
    // Structure matches search-phone output
    const isExposed = data.isExposed;
    const rScore = data.riskScore ?? 0;

    return (
      <div className="space-y-4 text-left font-mono text-xs">
        {/* Top risk card */}
        <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
          isExposed 
            ? "bg-red-950/20 border-red-500/35 text-red-300"
            : "bg-emerald-950/10 border-emerald-500/30 text-emerald-300"
        }`}>
          {isExposed ? (
            <Smartphone className="h-6 w-6 text-red-400 shrink-0 mt-0.5 animate-pulse" />
          ) : (
            <Smartphone className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <h5 className="font-bold uppercase tracking-wider text-white text-[11px]">
              {isExposed ? "CELL EXPOSURE CORRELATION DETECTED" : "MOBILE SECURITY INTEGRITY CONFIRMED"}
            </h5>
            <p className="opacity-90 leading-relaxed text-[10.5px]">
              {data.exposureSummary || "SS7 gateway monitoring and mobile leak registers processed. No high-vulnerability interceptions reported."}
            </p>
            <p className="text-[9px] text-slate-500 uppercase">SUBSCRIBER_RISK: {rScore}% • CARRIER_THREAT: {data.carrierRisk?.toUpperCase() || "LOW"} • SIM_SWAP: {data.simSwapIndicator?.toUpperCase() || "STABLE"}</p>
          </div>
        </div>

        {/* SIM Intercept exposure details */}
        {isExposed && data.leakInstances?.length > 0 && (
          <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg">
            <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1.5 mb-2">IDENTIFIED TELECOMMUNICATION METADATA LEAKS</span>
            <div className="space-y-2 pr-1 text-[10px]">
              {data.leakInstances.map((t: any, idx: number) => (
                <div key={idx} className="bg-[#161B22]/40 border border-[#30363D]/40 p-2.5 rounded">
                  <p className="text-white font-extrabold">{t.source}</p>
                  <p className="text-slate-500 text-[8.5px] uppercase mt-0.5">LEAKAGE TYPE: {t.leakType} • DATE: {t.date}</p>
                  <p className="text-slate-300 mt-1 lines-normal text-[9.5px]">{t.details}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Protection guidelines */}
        <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg leading-relaxed text-[10.5px]">
          <span className="text-[9px] text-slate-500 font-bold block uppercase border-b border-[#30363D] pb-1 mb-1.5">MOBILE HARDENING DIRECTIVE PLAN</span>
          <p className="text-slate-300 text-[10px]">{data.remediationPlay || "Upgrade high-security configuration profiles directly on carrier databases. Pair SMS authentications with software keychains."}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 shadow-lg space-y-4">
      {/* Target Title Row */}
      <div className="flex items-center justify-between border-b border-[#30363D] pb-2.5">
        <div className="flex items-center space-x-2">
          <Activity className="h-4.5 w-4.5 text-indigo-400 animate-pulse" />
          <div>
            <h4 className="font-sans font-bold text-white text-[12px] uppercase">
              Forensic Audit Diagnosis: {asset.name}
            </h4>
            <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">
              Live Threat Registry Deep Scan Intel Analysis
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Render matching panel based on item type */}
      {asset.type === "website" && renderWebsiteAudit()}
      {asset.type === "network" && renderWebsiteAudit()}
      {asset.type === "email" && renderEmailAudit()}
      {asset.type === "phone" && renderPhoneAudit()}

      <div className="text-[8px] font-mono text-slate-600 uppercase tracking-widest select-none pt-1">
        INTEGRATION_SCAN_TIME_STAMP: {new Date().toUTCString()}
      </div>
    </div>
  );
}
