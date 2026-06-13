import React from "react";
import { MonitorAsset } from "../types";
import { Activity, Shield, AlertTriangle, Radio, BarChart3 } from "lucide-react";

interface TelemetryMetricsProps {
  assets: MonitorAsset[];
  attackCyclesBlocked: number;
}

export default function TelemetryMetrics({ assets, attackCyclesBlocked }: TelemetryMetricsProps) {
  const totalAssets = assets.length;
  const underAttackCount = assets.filter(a => a.status === "under_attack").length;
  const compromisedCount = assets.filter(a => a.status === "compromised").length;
  
  // Calculate aggregate security health score (0-100)
  const averageHealth = totalAssets > 0 
    ? Math.round(assets.reduce((sum, a) => sum + (100 - a.threatScore), 0) / totalAssets)
    : 100;

  // Let's draw an animated step-chart of historical telemetry using SVGs!
  // Simple deterministic line graph mapping live packet traffic spikes in real-time.
  const activeAvgPacketRate = Math.round(
    assets.reduce((sum, a) => sum + a.packetRate, 0) / Math.max(1, totalAssets)
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Risk Metrics Ring & Health Card */}
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 flex items-center space-x-4">
        <div className="relative h-16 w-16 shrink-0">
          <svg className="h-full w-full -rotate-90">
            <circle cx="32" cy="32" r="26" fill="transparent" stroke="#1c2128" strokeWidth="4.5" />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="transparent"
              stroke={averageHealth > 75 ? "#10b981" : averageHealth > 40 ? "#f59e0b" : "#f87171"}
              strokeWidth="4.5"
              strokeDasharray={163.3}
              strokeDashoffset={163.3 - (163.3 * averageHealth) / 100}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-sm font-extrabold text-white">{averageHealth}%</span>
            <span className="text-[6.5px] font-mono text-slate-550 uppercase leading-none">GRID</span>
          </div>
        </div>
        <div className="min-w-0 flex-1 leading-tight space-y-1">
          <span className="font-mono text-[8px] text-slate-550 block uppercase tracking-wider">AGGREGATE SECURITY STATE</span>
          <h4 className="font-sans font-bold text-sm text-slate-150">
            {averageHealth > 85 ? "Optimal Network Policy" : averageHealth > 50 ? "Sustained Threat Shield" : "Critical Countermeasures Needed"}
          </h4>
          <span className="font-mono text-[9px] text-slate-500 block uppercase">SECURE COVENANTS SEC-3</span>
        </div>
      </div>

      {/* Cyber Defence State & Logs */}
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 flex items-center justify-between">
        <div className="space-y-1">
          <span className="font-mono text-[83px] text-indigo-400 font-extrabold leading-none block">
            {attackCyclesBlocked}
          </span>
          <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest block">ATTACK INTRUSIONS BLOCK-FALL</span>
        </div>
        <div className="border-l border-[#30363D] pl-4 h-full flex flex-col justify-center text-left leading-tight space-y-2">
          <div>
            <div className="flex items-center space-x-1.5 font-mono text-[10px]">
              <span className={`h-1.5 w-1.5 rounded-full ${underAttackCount > 0 ? "bg-red-500 animate-ping" : "bg-emerald-500"}`}></span>
              <span className="text-slate-350">{underAttackCount} ACTIVE ATTACKS</span>
            </div>
            <span className="text-[8px] font-mono text-slate-550 block uppercase ml-3">REAL-TIME TELEMETRY</span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5 font-mono text-[10px]">
              <span className={`h-1.5 w-1.5 rounded-full ${compromisedCount > 0 ? "bg-red-405 animate-pulse" : "bg-slate-700"}`}></span>
              <span className="text-slate-355">{compromisedCount} CRITICAL BREACHES</span>
            </div>
            <span className="text-[8px] font-mono text-slate-550 block uppercase ml-3">UNDERGROUND LEAKS INST</span>
          </div>
        </div>
      </div>

      {/* Real-time Custom SVG Line Wave Chart */}
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#30363D]/40 pb-1">
          <div className="flex items-center space-x-1">
            <Activity className="h-3.5 w-3.5 text-indigo-400" />
            <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">Grid Live Packet Pulse</span>
          </div>
          <span className="font-mono text-[10px] font-bold text-white uppercase">{activeAvgPacketRate} pps</span>
        </div>
        
        {/* Animated Custom SVG waves */}
        <div className="h-10 mt-2 relative overflow-hidden">
          <svg viewBox="0 0 100 20" className="w-full h-full select-none">
            <path
              d={`M 0 15 
                  Q 15 ${5 + (activeAvgPacketRate % 8)} 30 15 
                  T 60 ${10 - (activeAvgPacketRate % 4)} 
                  T 90 ${3 + (activeAvgPacketRate % 12)} 
                  T 100 15 
                  L 100 20 L 0 20 Z`}
              fill="rgba(99, 102, 241, 0.12)"
              stroke="rgba(99, 102, 241, 0.45)"
              strokeWidth="1.2"
              className="animate-pulse"
            />
            {/* Rapid second overlay */}
            <path
              d={`M 0 10 
                  Q 25 ${8 - (activeAvgPacketRate % 6)} 50 10 
                  T 100 ${12 + (activeAvgPacketRate % 5)}
                  L 100 20 L 0 20 Z`}
              fill="rgba(16, 185, 129, 0.05)"
              stroke="rgba(16, 185, 129, 0.35)"
              strokeWidth="0.8"
            />
          </svg>
        </div>
        <span className="font-mono text-[7px] text-slate-600 block text-right mt-1">1-SEC POOL DATASTREAM GATE</span>
      </div>
    </div>
  );
}
