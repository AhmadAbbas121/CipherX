import React, { useState, useEffect, useRef } from "react";
import { Terminal, Shield, Play, AlertOctagon, Globe, SlidersHorizontal, Eye } from "lucide-react";

interface LogEvent {
  id: string;
  time: string;
  type: string;
  location: string;
  incident: string;
  severity: "critical" | "high" | "medium" | "low";
  node: string;
}

const SEED_LOGS: LogEvent[] = [
  { id: "log-1", time: "03:47:11", type: "MFA bypass exploit", location: "St Petersburg IP range", incident: "Unauthenticated token verification hold", severity: "critical", node: "AUTH-01" },
  { id: "log-2", time: "03:46:58", type: "Ransomware canary alert", location: "Global Data Center East", incident: "Entropy threshold breach on file system", severity: "critical", node: "STO-NODE-08" },
  { id: "log-3", time: "03:46:42", type: "SQL Injection crawl", location: "Berlin Tor exit server", incident: "High frequency string sweeps of user catalogs", severity: "high", node: "WEB-GATEWAY" },
  { id: "log-4", time: "03:45:19", type: "Phishing payload warning", location: "Internal Mail server", incident: "In-out links bypassing secure proxy layers", severity: "medium", node: "MAIL-03" },
  { id: "log-5", time: "03:44:03", type: "SSH brute sweep", location: "Shenzhen subnet address", incident: "140 unauthenticated logins in 3 seconds", severity: "medium", node: "SSH-SYS-04" },
  { id: "log-6", time: "03:40:12", type: "Exfiltration pipeline block", location: "Cloud Storage Bucket West", incident: "Large file transfer exceeding 50GB egress alert", severity: "high", node: "S3-STORAGE" }
];

const HUB_POSTURES = [
  { region: "North America Hub", status: "ELEVATED (DEFCON 2)", ipSinks: 1409, color: "text-red-400" },
  { region: "Western Europe Vault", status: "MONITORED", ipSinks: 382, color: "text-amber-400" },
  { region: "East Asia Boundary", status: "HIGH ATTACK DENSITY", ipSinks: 4801, color: "text-red-500" },
  { region: "Latin America gateway", status: "NOMINAL", ipSinks: 104, color: "text-emerald-400" }
];

export default function SocPanel() {
  const [logs, setLogs] = useState<LogEvent[]>(SEED_LOGS);
  const [blockedCount, setBlockedCount] = useState(829410);
  const [probeCount, setProbeCount] = useState(14028);
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium">("all");
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll effect for terminal-feeling alignment
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = 0;
    }
  }, [logs]);

  // Simulate dynamically received Websocket connection streams
  useEffect(() => {
    const types = [
      "SQL Injection attempt", "DDoS mitigation node", "MFA exhaust hold", "Malicious executable capture", 
      "Lateral access check", "DNS poisoning intercept", "Token hijack blocked", "API rate-limit override"
    ];
    const locations = [
      "Frankfurt Tor node", "Shanghai enterprise ISP", "Rio de Janeiro proxy", "Chicago public wifi", 
      "Amsterdam VPN gateway", "Seoul backbone router", "Sydney consumer subnet", "Moscow edge relay"
    ];
    const incidents = [
      "Uncommon content payload delivery on index routing", "Accessing unmapped directory structures", 
      "30 auth packets per millisecond from single proxy", "Unrecognized system binary execution hold",
      "Lateral directory query from public-facing interface", "Internal proxy token duplicate scan",
      "Spoofing DNS resolves to hijack egress communication", "Bypassing enterprise rate limits via chunk splits"
    ];
    const severities: ("critical" | "high" | "medium" | "low")[] = ["critical", "high", "medium", "medium"];
    const nodes = ["WEB-GATE", "AUTH-VIP", "S3-BUCKET", "SSH-SYS", "PROXY-EDGE", "SINK-02"];

    const interval = setInterval(() => {
      // Simulate ticking values
      setBlockedCount(prev => prev + Math.floor(Math.random() * 4) + 1);
      setProbeCount(prev => prev + Math.floor(Math.random() * 2) + 1);

      // Assemble new random threat event log
      const dateObj = new Date();
      const pad = (num: number) => num.toString().padStart(2, "0");
      const timestampString = `${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;
      
      const randIdx = (arr: any[]) => Math.floor(Math.random() * arr.length);
      const randomSeverity = severities[randIdx(severities)];
      
      const newEvent: LogEvent = {
        id: `log-${Date.now()}`,
        time: timestampString,
        type: types[randIdx(types)],
        location: locations[randIdx(locations)],
        incident: incidents[randIdx(incidents)],
        severity: randomSeverity,
        node: nodes[randIdx(nodes)]
      };

      setLogs(prev => [newEvent, ...prev.slice(0, 35)]); // Keep max 35 logs in queue to avoid DOM memory leakage
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logs.filter(log => {
    if (filter === "all") return true;
    return log.severity === filter;
  });

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "critical": return "text-red-500 font-extrabold";
      case "high": return "text-orange-400 font-bold";
      case "medium": return "text-amber-400";
      default: return "text-emerald-400";
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg space-y-4">
      {/* Visual Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#30363D] pb-3 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-sans font-semibold text-white text-sm uppercase">SentinelX Tactical SOC Stream</h3>
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="font-mono text-[9px] text-slate-400">REAL-TIME SECTOR THREAT MONITOR & SIEM ALERTER</p>
        </div>

        {/* SIEM filtration selectors */}
        <div className="flex items-center space-x-2 bg-[#0D0F12] border border-[#30363D] rounded-lg p-1">
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500 ml-2" />
          <div className="flex space-x-1 text-[9.5px] font-mono">
            {["all", "critical", "high", "medium"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl as any)}
                className={`px-2 py-1 rounded capitalize transition-all cursor-pointer ${
                  filter === lvl
                    ? "bg-[#161B22] border border-[#30363D] text-indigo-400 font-bold"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic statistics tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg text-left">
          <span className="text-[8.5px] font-mono text-slate-550 block uppercase font-bold tracking-wider">L3 Attack vectors Blocked</span>
          <p className="text-lg font-mono font-extrabold text-emerald-400 mt-1 tracking-wider leading-none">
            {blockedCount.toLocaleString()}
          </p>
          <span className="text-[9px] font-mono text-emerald-500/85 mt-2 inline-block">● Outbound exfiltrations stopped</span>
        </div>
        <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg text-left">
          <span className="text-[8.5px] font-mono text-slate-550 block uppercase font-bold tracking-wider">Active Dark Web mentions</span>
          <p className="text-lg font-mono font-extrabold text-indigo-400 mt-1 tracking-wider leading-none">
            {probeCount.toLocaleString()}
          </p>
          <span className="text-[9px] font-mono text-indigo-500/85 mt-2 inline-block">● Botnet scans indexed</span>
        </div>
        <div className="bg-[#0D0F12] border border-[#30363D] p-3 rounded-lg text-left">
          <span className="text-[8.5px] font-mono text-slate-550 block uppercase font-bold tracking-wider">Gateway Vulnerabilities</span>
          <p className="text-lg font-mono font-extrabold text-red-500 mt-1 tracking-wider leading-none">
            18 Critical Sinks
          </p>
          <span className="text-[9px] font-mono text-red-400/85 mt-2 inline-block animate-pulse">▲ Vulnerability Alert Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Real-time terminal log viewer */}
        <div className="lg:col-span-8 flex flex-col space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[9px] font-mono font-bold text-indigo-405 uppercase tracking-widest flex items-center space-x-1">
              <Terminal className="h-3.5 w-3.5 text-indigo-400 mr-1 animate-pulse" />
              <span>SIEM Firewall Event Logs Stream [INTELLIGENT BROKER]</span>
            </span>
          </div>

          <div
            ref={logContainerRef}
            className="bg-[#0D0F12] border border-[#30363D] rounded-lg p-3 h-[340px] overflow-y-auto font-mono text-[10.5px] text-slate-300 space-y-2.5 scrollbar-thin flex flex-col"
          >
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <div key={log.id} className="border-b border-[#30363D]/60 pb-2 flex flex-col space-y-1 hover:bg-[#1C2128]/35 px-1.5 py-1 rounded transition-all select-all">
                  <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-600">[{log.time}]</span>
                      <span className="text-slate-550">Node: {log.node}</span>
                      <span className={`bg-[#161B22] border border-[#30363D] px-1.5 py-0.5 rounded text-[8.5px] capitalize font-bold leading-none ${getSeverityColor(log.severity)}`}>
                        {log.severity}
                      </span>
                    </div>
                    <span className="text-indigo-400 font-bold text-[10px] uppercase tracking-wider">{log.type}</span>
                  </div>
                  <p className="text-gray-400 leading-normal font-sans">
                    Incident: <span className="text-slate-200">{log.incident}</span> (Source: <span className="text-amber-400/90 font-mono">{log.location}</span>)
                  </p>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-16 text-slate-500 h-full">
                <AlertOctagon className="h-6 w-6 text-slate-700 animate-bounce mb-2" />
                <p>No logged threats matching the current triage filter.</p>
              </div>
            )}
          </div>
        </div>

        {/* Regional Hub Statuses */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#0D0F12] border border-[#30363D] rounded-lg p-4 space-y-4">
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block">Global Ingress Sinks</span>
            <p className="text-[10px] font-sans text-slate-500 mt-0.5 font-bold">Monitoring major regional cyber nodes</p>
          </div>

          <div className="space-y-3.5 my-1">
            {HUB_POSTURES.map((hub, idx) => (
              <div key={idx} className="border-b border-[#30363D]/60 pb-2 flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="font-bold text-slate-200">{hub.region}</span>
                  <span className={`font-mono text-[9px] font-bold ${hub.color}`}>{hub.status}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Blocked Relay IP Pools:</span>
                  <span className="text-slate-300">{hub.ipSinks.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#161B22] border border-[#30363D] p-2.5 rounded text-[10px] font-mono text-slate-400 tracking-wide text-center leading-normal">
            <span className="text-indigo-400 font-bold">SOC HEURISTIC ACTIVE</span>
            <p className="mt-1 text-slate-500 font-sans text-[10px]">Anomaly flags are triggered at &gt;3 credential stuffing anomalies per second.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
