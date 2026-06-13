import React, { useEffect, useRef } from "react";
import { LiveEvent } from "../types";
import { ShieldCheck, ShieldAlert, Cpu, Terminal, ArrowRight } from "lucide-react";

interface LiveConsoleLogsProps {
  logs: LiveEvent[];
  onClearLogs: () => void;
}

export default function LiveConsoleLogs({ logs, onClearLogs }: LiveConsoleLogsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogTypeBadge = (type: string) => {
    switch (type) {
      case "attack":
        return <span className="text-red-400 font-extrabold bg-red-950/40 px-1 border border-red-500/20 rounded mr-1 animate-pulse">ATTACK</span>;
      case "mitigated":
        return <span className="text-emerald-450 font-semibold bg-emerald-950/40 px-1 border border-emerald-500/20 rounded mr-1">BLOCKED</span>;
      case "probe":
        return <span className="text-amber-500 font-semibold bg-amber-955/10 px-1 border border-amber-500/20 rounded mr-1">PROBE</span>;
      case "compromise":
        return <span className="text-indigo-400 font-semibold bg-indigo-950/40 px-1 border border-indigo-500/20 rounded mr-1">BREACH</span>;
      default:
        return <span className="text-slate-450 bg-slate-900 px-1 rounded mr-1">TRAFFIC</span>;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-red-400 font-bold";
      case "high": return "text-orange-400 font-semibold";
      case "medium": return "text-amber-400";
      default: return "text-slate-300";
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg flex flex-col h-[320px]">
      <div className="flex items-center justify-between border-b border-[#30363D] pb-2 mb-3">
        <div className="flex items-center space-x-2">
          <Terminal className="h-4 w-4 text-indigo-400" />
          <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wide">Live Threat & Traffic Stream Logs</h4>
        </div>
        <button
          onClick={onClearLogs}
          className="text-[8px] font-mono font-bold text-slate-500 hover:text-slate-300 uppercase bg-[#0D0F12] border border-[#30363D] px-1.5 py-0.5 rounded transition-all cursor-pointer"
        >
          Flush Buffers
        </button>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 bg-[#0D0F12] border border-[#30363D] rounded-lg p-3 font-mono text-[10px] space-y-1.5 overflow-y-auto scrollbar-thin select-text text-left leading-normal"
      >
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center space-y-1 py-8">
            <Cpu className="h-5 w-5 animate-pulse text-slate-700" />
            <p className="uppercase text-[8px] tracking-wider select-none">TUNNEL ESTABLISHED. STREAM SYNC COMMENCING...</p>
          </div>
        ) : (
          logs.map((log) => (
            <div 
              key={log.id} 
              className={`border-b border-[#30363D]/10 pb-1 flex items-start space-x-1 hover:bg-slate-900/30 transition-all ${
                log.severity === "critical" ? "bg-red-950/5 p-1 rounded" : ""
              }`}
            >
              <span className="text-slate-550 shrink-0 select-none">[{log.timestamp}]</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center">
                  {getLogTypeBadge(log.type)}
                  <span className="text-slate-400 font-semibold mr-1.5">
                    [{log.assetName || "global"}]
                  </span>
                  <span className={`${getSeverityColor(log.severity)} break-all`}>
                    {log.message}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[8px] font-mono text-slate-500 uppercase tracking-widest select-none">
        <span className="flex items-center space-x-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>SYSTEM_OK: ACTIVE PROBE INBOUND</span>
        </span>
        <span>BUFFER_LINES: {logs.length}</span>
      </div>
    </div>
  );
}
