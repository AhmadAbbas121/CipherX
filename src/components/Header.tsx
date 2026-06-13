import React, { useState, useEffect } from "react";
import { Shield, AlertTriangle, Radio, Bell, Flame } from "lucide-react";

interface HeaderProps {
  onOpenNotifications: () => void;
  unseenAlerts: number;
}

export default function Header({ onOpenNotifications, unseenAlerts }: HeaderProps) {
  const [exposedRecordsCount, setExposedRecordsCount] = useState(148729013);
  const [activeIncidentCount, setActiveIncidentCount] = useState(42);

  // Simulate dynamic threat exfiltration count changes typical for high-activity cyber warfare centers
  useEffect(() => {
    const interval = setInterval(() => {
      setExposedRecordsCount(prev => prev + Math.floor(Math.random() * 12) + 1);
      if (Math.random() > 0.8) {
        setActiveIncidentCount(prev => {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const next = prev + delta;
          return next < 30 ? 30 : next > 55 ? 55 : next;
        });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-[#30363D] bg-[#161B22]/95 backdrop-blur-md sticky top-0 z-40 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand visual identity */}
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 border border-indigo-400/50 p-2 rounded flex items-center justify-center shadow-lg shadow-indigo-950/30">
            <Shield className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-sans font-bold tracking-tight text-lg text-white">SENTINEL</span>
              <span className="font-sans font-bold tracking-tight text-lg text-indigo-400">X</span>
              <div className="bg-orange-500/10 border border-orange-500/30 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold tracking-widest text-orange-500 animate-pulse">
                ELEVATED // ALPHA-3
              </div>
            </div>
            <p className="font-mono text-[9px] text-gray-500 tracking-wider">National Cyber Defense Node v4.0.2</p>
          </div>
        </div>

        {/* Global Security Operations Center status bar */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="bg-[#0D0F12] border border-[#30363D] rounded px-3.5 py-1.5 flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-450 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-gray-500 font-mono">GLOBAL THREAT LEVEL:</span>
            </div>
            <span className="text-orange-500 font-mono font-bold uppercase tracking-wider">ELEVATED // ALPHA-3</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Global Aggregated Exposures</p>
              <p className="text-indigo-400 font-mono text-sm font-bold tracking-wider">
                {exposedRecordsCount.toLocaleString()}
              </p>
            </div>
            <div className="h-8 w-px bg-[#30363D]"></div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Active Incidents</p>
              <p className="text-orange-400 font-mono text-sm font-bold tracking-wider">
                {activeIncidentCount} CVE Sinks
              </p>
            </div>
          </div>
        </div>

        {/* Actions panel */}
        <div className="flex items-center space-x-3">
          <div className="bg-[#0D0F12] border border-[#30363D] rounded px-2.5 py-1 flex items-center space-x-2 text-[11px] font-mono text-emerald-400">
            <Radio className="h-3 w-3 animate-pulse text-emerald-400" />
            <span className="font-bold uppercase tracking-wide">GRID SYNCED</span>
          </div>

          <button
            onClick={onOpenNotifications}
            className="relative bg-[#0D0F12] hover:bg-[#1C2128] border border-[#30363D] p-2.5 rounded text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Global Breach Notification System"
          >
            <Bell className="h-4 w-4" />
            {unseenAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono font-bold text-[9px] h-4 w-4 rounded-full flex items-center justify-center border border-slate-950 animate-bounce">
                {unseenAlerts}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
