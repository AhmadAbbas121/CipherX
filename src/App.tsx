import React, { useState, useEffect } from "react";
import { Shield, Radio, Layers, Cpu, LogOut, User, Terminal } from "lucide-react";
import GridMonitorConsole from "./components/GridMonitorConsole";
import ActiveAuditInspection from "./components/ActiveAuditInspection";
import AisIncidentChat from "./components/AisIncidentChat";
import AuthScreen from "./components/AuthScreen";
import EmailInspector from "./components/EmailInspector";
import NetworkMonitor from "./components/NetworkMonitor";
import CyberNewsModule from "./components/CyberNewsModule";
import { MonitorAsset } from "./types";
import { playPingTone } from "./utils/audio";

export default function App() {
  const [selectedAsset, setSelectedAsset] = useState<MonitorAsset | null>(null);
  const [auditData, setAuditData] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<{ username: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [dashboardTab, setDashboardTab] = useState<"fleet" | "manual" | "news">("fleet");

  // Check logon status on initial load
  useEffect(() => {
    const savedUser = localStorage.getItem("cipherx_current_operator");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (err) {
        console.error("Failed to restore operator session", err);
      }
    }
    setLoading(false);
  }, []);

  const handleAuthSuccess = (user: { username: string; email: string }) => {
    localStorage.setItem("cipherx_current_operator", JSON.stringify(user));
    setCurrentUser(user);
    setSelectedAsset(null);
    setAuditData(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("cipherx_current_operator");
    setCurrentUser(null);
    setSelectedAsset(null);
    setAuditData(null);
    playPingTone();
  };

  const handleSelectAssetAudit = (asset: MonitorAsset | null, data: any) => {
    setSelectedAsset(asset);
    setAuditData(data);
  };

  if (loading) {
    return (
      <div className="bg-[#0D0F12] min-h-screen flex items-center justify-center font-mono text-xs text-slate-500 uppercase tracking-widest">
        <div className="space-y-3 text-center">
          <div className="h-4 w-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <span>Decrypting Operator profile state...</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="bg-[#0D0F12] min-h-screen text-slate-100 font-sans flex flex-col justify-between">
        <AuthScreen onSuccess={handleAuthSuccess} />
      </div>
    );
  }

  return (
    <div className="bg-[#0D0F12] min-h-screen text-slate-100 font-sans selection:bg-indigo-550/30 selection:text-indigo-200 flex flex-col justify-between">
      
      {/* 1. Header Navigation Bar */}
      <div>
        <header className="border-b border-[#30363D] bg-[#161B22]/95 sticky top-0 z-40 text-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-[#1C2128] border border-[#30363D] p-2 rounded flex items-center justify-center">
                <Shield className="h-5 w-5 text-indigo-400" />
              </div>
              <div className="text-left leading-none">
                <h1 className="font-sans font-bold tracking-tight text-sm text-white flex items-center space-x-1.5 align-baseline">
                  <span>CIPHER</span>
                  <span className="text-indigo-455 font-extrabold">X</span>
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/45 px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase tracking-widest leading-none">GUARD LIVE</span>
                </h1>
                <p className="font-mono text-[8.5px] text-slate-500 tracking-wider uppercase mt-1">Unified Threat & Telemetry Console v5.2</p>
              </div>
            </div>

            {/* User Session HUD and actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 bg-[#1C2128] border border-[#30363D] px-3 py-1.5 rounded-lg font-mono text-[10px]">
                <User className="h-3.5 w-3.5 text-indigo-400" />
                <span className="text-slate-300 font-semibold">{currentUser.username}</span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-500 truncate max-w-[150px]">{currentUser.email}</span>
              </div>

              <div className="flex items-center space-x-2 text-[10px] font-mono text-emerald-450 bg-[#0D0F12] border border-[#30363D] px-3 py-1 rounded">
                <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
                <span className="font-bold uppercase tracking-wider">ACTIVE GRID SECURE</span>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 bg-[#1C2128] hover:bg-[#252C36] border border-[#30363D] rounded-lg text-slate-400 hover:text-red-400 transition-colors flex items-center justify-center cursor-pointer"
                title="Disconnect Security Logon Profile"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* 2. Hero operational section */}
        <section className="bg-[#161B22]/40 border-b border-[#30363D] py-5 mb-5 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <h2 className="font-sans font-bold text-white text-base tracking-tight flex items-center space-x-2">
                <Layers className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
                <span>Live Intelligence & Network Traffic Monitoring Command Dashboard</span>
              </h2>
              <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">
                CipherX continuously monitors packet metrics and traffic speeds for sovereign endpoints. Add and inspect websites, network IP nodes, email directories, and mobile identifiers in real-time. Toggle audit simulations to test firewalls or query real-world engines (VirusTotal & Threat Registers) sequentially.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Main Dashboard Workspace layout */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-6">
          
          {/* Dashboard HUD View Switcher Tabs */}
          <div className="flex border-b border-[#30363D] select-none text-[11px] font-mono uppercase tracking-wider gap-2">
            <button
              onClick={() => { setDashboardTab("fleet"); playPingTone(); }}
              className={`py-2 px-4 rounded-t-lg font-bold transition-all border-t border-x ${
                dashboardTab === "fleet"
                  ? "bg-[#161B22] border-[#30363D] text-indigo-400 font-extrabold"
                  : "border-transparent text-slate-500 hover:text-slate-350 cursor-pointer"
              }`}
            >
              <span>🎛️ Continuous Fleet Console</span>
            </button>
            <button
              onClick={() => { setDashboardTab("manual"); playPingTone(); }}
              className={`py-2 px-4 rounded-t-lg font-bold transition-all border-t border-x ${
                dashboardTab === "manual"
                  ? "bg-[#161B22] border-[#30363D] text-indigo-400 font-extrabold"
                  : "border-transparent text-slate-500 hover:text-slate-350 cursor-pointer"
              }`}
            >
              <span>🔍 Manual Security Scan Toolkit</span>
            </button>
            <button
              onClick={() => { setDashboardTab("news"); playPingTone(); }}
              className={`py-2 px-4 rounded-t-lg font-bold transition-all border-t border-x ${
                dashboardTab === "news"
                  ? "bg-[#161B22] border-[#30363D] text-indigo-400 font-extrabold"
                  : "border-transparent text-slate-500 hover:text-slate-350 cursor-pointer"
              }`}
            >
              <span>📰 Live Threat Feed & News</span>
            </button>
          </div>

          {dashboardTab === "fleet" ? (
            <div className="space-y-6">
              {/* Master Live Monitor grid */}
              <GridMonitorConsole 
                currentUser={currentUser}
                onSelectAssetAudit={handleSelectAssetAudit} 
              />

              {/* Sub-panels for Active Forensic Audit Result & Chatbot */}
              {(selectedAsset || auditData) && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 animate-fade-in">
                  
                  {/* Left Column: Forensic result details */}
                  <div className="lg:col-span-7">
                    {selectedAsset && auditData ? (
                      <ActiveAuditInspection 
                        asset={selectedAsset} 
                        data={auditData} 
                        onClose={() => handleSelectAssetAudit(null, null)} 
                      />
                    ) : (
                      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-6 text-center text-slate-500 font-mono text-xs">
                        <Cpu className="h-5 w-5 mx-auto mb-2 text-slate-650 animate-pulse" />
                        <span>SELECTION PENDING FOR FORENSIC DEEP AUDIT SCANS</span>
                      </div>
                    )}
                  </div>

                  {/* Right Column: AI Incident Adviser Chat */}
                  <div className="lg:col-span-5">
                    <AisIncidentChat selectedAsset={selectedAsset} />
                  </div>

                </div>
              )}
            </div>
          ) : dashboardTab === "manual" ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              <EmailInspector />
              <NetworkMonitor />
            </div>
          ) : (
            <div className="animate-fade-in">
              <CyberNewsModule />
            </div>
          )}

        </main>
      </div>

      {/* 4. Footer credits signature */}
      <footer className="border-t border-[#30363D] bg-[#0D0F12] py-5 mt-10 text-slate-500 text-center font-mono text-[9px] uppercase tracking-wider">
        <div className="max-w-7xl mx-auto px-4 space-y-1 font-mono">
          <p>© 2026 CipherX Grid Security Network • Live Fleet Telemetry Build</p>
          <p className="text-slate-605 text-[8px]">Active packet scrubbers responsive under ISO 27001 & CCPA system guidelines</p>
        </div>
      </footer>

    </div>
  );
}
