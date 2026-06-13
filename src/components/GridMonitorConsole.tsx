import React, { useState, useEffect } from "react";
import { 
  MonitorAsset, 
  LiveEvent, 
  AssetType, 
  AssetStatus 
} from "../types";
import { 
  playPingTone, 
  playAlarmBuzzer, 
  playSuccessChime 
} from "../utils/audio";
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Search, 
  Radio, 
  Volume2, 
  VolumeX, 
  Zap, 
  Terminal, 
  Cpu, 
  Clock, 
  Globe, 
  Network, 
  Mail, 
  Phone, 
  AlertTriangle,
  RefreshCw,
  Info
} from "lucide-react";
import LiveConsoleLogs from "./LiveConsoleLogs";
import TelemetryMetrics from "./TelemetryMetrics";

interface GridMonitorConsoleProps {
  currentUser: { username: string; email: string };
  onSelectAssetAudit: (asset: MonitorAsset | null, auditData: any) => void;
}

const INITIAL_ASSETS: MonitorAsset[] = [
  {
    id: "as-01",
    name: "Primary Web Gateway",
    type: "website",
    target: "google.com",
    status: "clean",
    lastCheck: "Never",
    packetRate: 15,
    bandwidthMbps: 4.2,
    threatScore: 4,
    attackType: null,
    lastIncident: null
  },
  {
    id: "as-02",
    name: "DMZ Edge Firewall",
    type: "network",
    target: "198.51.100.41",
    status: "defending",
    lastCheck: "Never",
    packetRate: 145,
    bandwidthMbps: 28.5,
    threatScore: 35,
    attackType: "SSH Port Sweep",
    lastIncident: "Scanning detected from standard offshore subnets."
  },
  {
    id: "as-03",
    name: "Executive Mail Server",
    type: "email",
    target: "admin@corp-cloud.net",
    status: "clean",
    lastCheck: "Never",
    packetRate: 2,
    bandwidthMbps: 0.1,
    threatScore: 12,
    attackType: null,
    lastIncident: null
  },
  {
    id: "as-04",
    name: "Admin Mobile Link",
    type: "phone",
    target: "+1 (555) 704-5120",
    status: "clean",
    lastCheck: "Never",
    packetRate: 0,
    bandwidthMbps: 0,
    threatScore: 8,
    attackType: null,
    lastIncident: null
  }
];

export default function GridMonitorConsole({ currentUser, onSelectAssetAudit }: GridMonitorConsoleProps) {
  const [assets, setAssets] = useState<MonitorAsset[]>(() => {
    const customKey = `cipherx_assets_${currentUser.email.toLowerCase()}`;
    const saved = localStorage.getItem(customKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error(err);
      }
    }
    return INITIAL_ASSETS;
  });

  const [logs, setLogs] = useState<LiveEvent[]>([]);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [attackCyclesBlocked, setAttackCyclesBlocked] = useState(148);
  
  // Sync assets if current login operator changes
  useEffect(() => {
    const customKey = `cipherx_assets_${currentUser.email.toLowerCase()}`;
    const saved = localStorage.getItem(customKey);
    if (saved) {
      try {
        setAssets(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    } else {
      setAssets(INITIAL_ASSETS);
    }
  }, [currentUser]);

  // Persist assets custom state on updates
  useEffect(() => {
    const customKey = `cipherx_assets_${currentUser.email.toLowerCase()}`;
    localStorage.setItem(customKey, JSON.stringify(assets));
  }, [assets, currentUser]);
  
  // Form state
  const [newAssetName, setNewAssetName] = useState("");
  const [newAssetType, setNewAssetType] = useState<AssetType>("website");
  const [newAssetTarget, setNewAssetTarget] = useState("");
  const [formError, setFormError] = useState("");

  // Deep audit scan status
  const [auditingId, setAuditingId] = useState<string | null>(null);
  const [curAudioTriggered, setCurAudioTriggered] = useState(false);

  // Helper to append live logging line
  const addLog = (
    assetId: string, 
    assetName: string, 
    assetType: AssetType, 
    type: "probe" | "attack" | "info" | "mitigated" | "compromise", 
    message: string, 
    severity: "low" | "medium" | "high" | "critical" = "low"
  ) => {
    const timestamp = new Date().toLocaleTimeString();
    const newEvent: LiveEvent = {
      id: `ev-${Math.random().toString(36).substr(2, 9)}`,
      timestamp,
      assetId,
      assetName,
      assetType,
      type,
      message,
      severity
    };
    setLogs(prev => [...prev, newEvent].slice(-100)); // cap at 100 logs
  };

  // 1. Setup automatic live telemetry background scheduler loop
  useEffect(() => {
    // Generate initial startup logs
    addLog("system", "CipherX Broker", "network", "info", "Grid threat-monitoring pipeline established successfully.", "low");
    addLog("system", "CipherX Broker", "network", "info", "Integrations armed: VirusTotal Dynamic Domain API, Leak-Lookup Registry Index, Phone SIM-Swap OSINT Core.", "low");
    
    const interval = setInterval(() => {
      // 1. Update fluctuating rates for already added assets
      setAssets(currentAssets => {
        return currentAssets.map(asset => {
          let extraPackets = 0;
          let extraBandwidth = 0;
          
          if (asset.status === "under_attack") {
            extraPackets = Math.floor(Math.random() * 800) + 1200; // flooding packets
            extraBandwidth = Math.floor(Math.random() * 80) + 120;
          } else if (asset.status === "defending") {
            extraPackets = Math.floor(Math.random() * 200) + 300; 
            extraBandwidth = Math.floor(Math.random() * 15) + 10;
          } else {
            // standard idle noise
            extraPackets = Math.floor(Math.random() * 12) + 2; 
            extraBandwidth = parseFloat((Math.random() * 2).toFixed(1));
          }

          return {
            ...asset,
            packetRate: extraPackets,
            bandwidthMbps: extraBandwidth
          };
        });
      });

      // 2. Add realistic passive telemetry scan messages to scroll of logs
      const randomAsset = assets[Math.floor(Math.random() * assets.length)];
      if (randomAsset) {
        if (randomAsset.status === "under_attack") {
          addLog(
            randomAsset.id, 
            randomAsset.name, 
            randomAsset.type, 
            "attack", 
            `ALERT: Blocked brute force packet burst origin IP: ${Math.floor(Math.random() * 200) + 20}.45.18.2 from targeting ${randomAsset.target}`,
            "high"
          );
          if (audioEnabled) playAlarmBuzzer();
        } else if (Math.random() < 0.28) {
          // Normal background checks
          const verb = randomAsset.type === "website" ? "DNS ping latency: 32ms" :
                       randomAsset.type === "network" ? "ICMP socket polling" :
                       randomAsset.type === "email" ? "Crawl of underground spam databases" : "Audit level SS7 cell gateway lookup";
          
          addLog(
            randomAsset.id, 
            randomAsset.name, 
            randomAsset.type, 
            "info", 
            `Telemetry monitoring active: ${verb} on ${randomAsset.target}. Status: Stable.`,
            "low"
          );
          if (audioEnabled && Math.random() < 0.2) playPingTone();
        }
      }

      // 3. Occasionally simulate background threat attacks on random targets to show "be notified lively"
      if (Math.random() < 0.08) {
        setAssets(currentAssets => {
          const index = Math.floor(Math.random() * currentAssets.length);
          const targetAsset = currentAssets[index];
          
          if (targetAsset && targetAsset.status === "clean") {
            const attackVectors: Record<AssetType, string> = {
              website: "HTTP Flood DDoS Attack",
              network: "SYN Flood / Botnet Exhaustion sweep",
              email: "Bulk credentials stuffing campaign login requests",
              phone: "Suspicious Sim Swap Carrier Port Request Probe"
            };
            
            const isCritical = Math.random() > 0.4;
            const message = `IMMEDIATE WARNING: Detected active ${attackVectors[targetAsset.type]} directed at: ${targetAsset.target}! Perimeter shield engaged.`;
            
            addLog(
              targetAsset.id, 
              targetAsset.name, 
              targetAsset.type, 
              "attack", 
              message,
              isCritical ? "critical" : "high"
            );

            if (audioEnabled) {
              playAlarmBuzzer();
            }

            const updated = [...currentAssets];
            updated[index] = {
              ...targetAsset,
              status: "under_attack",
              threatScore: Math.floor(Math.random() * 40) + 55,
              attackType: attackVectors[targetAsset.type],
              lastIncident: `Intrusion engine alarmed under category: ${attackVectors[targetAsset.type]}. High hazard packets flagged.`
            };
            return updated;
          }
          return currentAssets;
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [assets, audioEnabled]);

  // 2. Action Handlers
  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!newAssetName.trim()) {
      setFormError("Asset identifier name is required");
      return;
    }
    if (!newAssetTarget.trim()) {
      setFormError("Monitoring query target is required");
      return;
    }

    // Basic validation
    if (newAssetType === "website") {
      const clean = newAssetTarget.trim().toLowerCase();
      if (!clean.includes(".") || clean.length < 4) {
        setFormError("Invalid domain format or web address (must contain dot e.g. target.com)");
        return;
      }
    } else if (newAssetType === "email") {
      if (!newAssetTarget.includes("@") || !newAssetTarget.includes(".")) {
        setFormError("Invalid email parameters. Must follow user@domain format.");
        return;
      }
    } else if (newAssetType === "phone") {
      const numerals = newAssetTarget.replace(/[^0-9]/g, "");
      if (numerals.length < 7) {
        setFormError("Invalid phone sequence structure. Needs at least 7 digits.");
        return;
      }
    }

    const newId = `as-${Math.random().toString(36).substr(2, 9)}`;
    const addedAsset: MonitorAsset = {
      id: newId,
      name: newAssetName.trim(),
      type: newAssetType,
      target: newAssetTarget.trim(),
      status: "clean",
      lastCheck: "Never Checks",
      packetRate: 1,
      bandwidthMbps: 0.1,
      threatScore: 0,
      attackType: null,
      lastIncident: null
    };

    setAssets(prev => [...prev, addedAsset]);
    addLog(newId, addedAsset.name, addedAsset.type, "info", `Registered new item: [${addedAsset.type.toUpperCase()}] targeting ${addedAsset.target} for monitoring.`, "low");
    if (audioEnabled) playSuccessChime();

    // Reset Form fields
    setNewAssetName("");
    setNewAssetTarget("");
  };

  const handleRemoveAsset = (id: string, name: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
    addLog(id, name, "website", "info", `Deregistered monitor asset: ${name} from Active Guard system.`, "low");
    if (audioEnabled) playPingTone();
  };

  // 3. Trigger manual cyber-attack simulation on an asset to show alerts immediately
  const handleSimulateAttack = (id: string) => {
    setAssets(currentAssets => {
      return currentAssets.map(asset => {
        if (asset.id === id) {
          const attackVectors: Record<AssetType, string> = {
            website: "DDoS Botnet Flooding",
            network: "Host Sweep / Router Poisoning Attempt",
            email: "Credential Stuffing Leak Spraying",
            phone: "Carrier SS7 SIM Swap Intercept Hijack"
          };
          
          addLog(
            asset.id, 
            asset.name, 
            asset.type, 
            "attack", 
            `MANUAL SIMULATED DISASTER MODE TRIGGERED: ${attackVectors[asset.type]} attacking: ${asset.target}!`, 
            "critical"
          );
          if (audioEnabled) playAlarmBuzzer();

          return {
            ...asset,
            status: "under_attack",
            threatScore: Math.floor(Math.random() * 30) + 70, // serious risk
            attackType: attackVectors[asset.type],
            lastIncident: `Threat actor initiated rapid automated probing campaign targeting mobile/endpoint keys.`
          };
        }
        return asset;
      });
    });
  };

  // 4. Cool "Live Defense System Mitigation" to restore status to secure
  const handleMitigateAttack = (id: string) => {
    setAssets(currentAssets => {
      return currentAssets.map(asset => {
        if (asset.id === id) {
          addLog(
            asset.id, 
            asset.name, 
            asset.type, 
            "mitigated", 
            `MITIGATION SYSTEM PROTOCOLS FULLY ENGAGED: Filtered brute force IP logs and rate-limited endpoint on: ${asset.target}. Security grid recovered.`, 
            "low"
          );
          setAttackCyclesBlocked(c => c + 1);
          if (audioEnabled) playSuccessChime();

          return {
            ...asset,
            status: "defending",
            threatScore: 18,
            attackType: null,
            lastIncident: "Attacking telemetry blocks recorded. Normal operations resumed."
          };
        }
        return asset;
      });
    });
  };

  // 5. Deep Scan Forensics - Queries the real backend APIs in real time!
  const handleDeepAuditCheck = async (asset: MonitorAsset) => {
    setAuditingId(asset.id);
    addLog(asset.id, asset.name, asset.type, "info", `COMMENCING HIGH PRIORITY LIVE INTEGRATION SEC-PROBE SCANS on target: ${asset.target}...`, "medium");
    if (audioEnabled) playPingTone();

    // Call actual backend endpoints depending on classification type!
    try {
      if (asset.type === "website" || asset.type === "network") {
        const response = await fetch("/api/monitor-site", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: asset.target })
        });
        
        if (!response.ok) throw new Error("Threat Engine offline or failed connection");
        const auditResult = await response.json();
        
        // Update local asset details based on actual endpoint results
        setAssets(currentAssets => {
          return currentAssets.map(a => {
            if (a.id === asset.id) {
              const updatedScore = Math.max(0, 100 - (auditResult.securityScore || 100)); // risk rate is opposite of health score
              return {
                ...a,
                lastCheck: new Date().toLocaleTimeString(),
                threatScore: updatedScore,
                status: updatedScore > 60 ? "compromised" : updatedScore > 20 ? "defending" : "clean"
              };
            }
            return a;
          });
        });

        addLog(
          asset.id, 
          asset.name, 
          asset.type, 
          auditResult.status === "online" ? "info" : "compromise", 
          `INTEGRATION DISCOVERY COMPLETED: Target status is ${auditResult.status.toUpperCase()} (Latency: ${auditResult.latency}ms). Policy score is ${auditResult.securityScore}/100. ${auditResult.virusTotal?.isMalicious ? "WARNING: Marked malicious on VirusTotal database index." : "No malicious threats confirmed on VirusTotal."}`,
          auditResult.virusTotal?.isMalicious ? "critical" : "low"
        );
        onSelectAssetAudit(asset, auditResult);

      } else if (asset.type === "email") {
        const response = await fetch("/api/search-breach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: asset.target })
        });
        
        if (!response.ok) throw new Error("Breach indexing sub-system failed");
        const auditResult = await response.json();
        
        const isExp = auditResult.assessment?.riskScore > 40 || auditResult.matchedBreaches?.length > 0;
        
        setAssets(currentAssets => {
          return currentAssets.map(a => {
            if (a.id === asset.id) {
              const rScore = auditResult.assessment?.riskScore || 0;
              return {
                ...a,
                lastCheck: new Date().toLocaleTimeString(),
                threatScore: rScore,
                status: rScore > 75 ? "compromised" : rScore > 40 ? "defending" : "clean"
              };
            }
            return a;
          });
        });

        addLog(
          asset.id, 
          asset.name, 
          asset.type, 
          isExp ? "compromise" : "info", 
          `BREACH CORRELATION LOGS PARSED: Exposing factors evaluated with risk quotient of ${auditResult.assessment?.riskScore ?? 0}%. Identified ${auditResult.matchedBreaches?.length || 0} active historical dark web index occurrences.`,
          isExp ? "high" : "low"
        );
        onSelectAssetAudit(asset, auditResult);

      } else if (asset.type === "phone") {
        // Phone auditing
        const response = await fetch("/api/search-phone", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: asset.target })
        });
        
        if (!response.ok) throw new Error("SIM Audit service unconfigured");
        const auditResult = await response.json();
        
        setAssets(currentAssets => {
          return currentAssets.map(a => {
            if (a.id === asset.id) {
              const rScore = auditResult.riskScore || 0;
              return {
                ...a,
                lastCheck: new Date().toLocaleTimeString(),
                threatScore: rScore,
                status: rScore > 75 ? "compromised" : rScore > 35 ? "defending" : "clean"
              };
            }
            return a;
          });
        });

        addLog(
          asset.id, 
          asset.name, 
          asset.type, 
          auditResult.isExposed ? "compromise" : "info", 
          `CELL OSINT COMPLETE: Mobile risk factor verified at ${auditResult.riskScore}%. Target carrier risk is labeled ${auditResult.carrierRisk.toUpperCase()}. SIM Intercept Vulnerability state: ${auditResult.simSwapIndicator.toUpperCase()}`,
          auditResult.isExposed ? "high" : "low"
        );
        onSelectAssetAudit(asset, auditResult);
      }
      
      if (audioEnabled) playSuccessChime();
    } catch (err: any) {
      console.error(err);
      addLog(asset.id, asset.name, asset.type, "info", `INTEGRATION FAULT: Diagnostic scan on ${asset.target} resulted in network handshaking error. Fallbacks active.`, "high");
    } finally {
      setAuditingId(null);
    }
  };

  const getAssetIcon = (type: AssetType) => {
    switch (type) {
      case "website": return <Globe className="h-4 w-4 text-sky-400" />;
      case "network": return <Network className="h-4 w-4 text-purple-400" />;
      case "email": return <Mail className="h-4 w-4 text-teal-400" />;
      case "phone": return <Phone className="h-4 w-4 text-amber-400" />;
    }
  };

  // Find if any asset is currently under attack for visual alerts banner
  const activeAttacks = assets.filter(a => a.status === "under_attack");

  return (
    <div className="space-y-6">
      
      {/* Lively Flash Alert banner if target is under attack */}
      {activeAttacks.length > 0 && (
        <div className="bg-red-950/40 border border-red-500/40 rounded-xl p-4 text-left relative overflow-hidden animate-pulse shadow-lg flex items-start space-x-3">
          <div className="absolute right-3 top-3 select-none flex space-x-1.5 opacity-20">
            <Radio className="h-20 w-20 text-red-500 animate-ping" />
          </div>
          <AlertTriangle className="h-6 w-6 text-red-400 shrink-0 mt-0.5 animate-bounce" />
          <div className="flex-1 min-w-0 font-sans">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
              CRITICAL ATTACK ADVISORY: {activeAttacks.length} TARGETS UNDER ACTIVE PROBE
            </h4>
            <p className="text-[11px] text-red-200 mt-0.5 leading-snug">
              Incident monitoring algorithms detected sustained intrusion attempts. Defensive layers are routing packet buffers through dynamic scrubbers. Action requested.
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeAttacks.map(a => (
                <button
                  key={a.id}
                  onClick={() => handleMitigateAttack(a.id)}
                  className="bg-red-600 hover:bg-red-500 hover:scale-[1.02] text-white font-mono font-bold text-[9px] px-2.5 py-1 rounded border border-red-400/20 uppercase transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <ShieldCheck className="h-3 w-3" />
                  <span>ENGAGE COUNTER-MITIGATION [{a.name}]</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Top Telemetry & Health Rings */}
      <TelemetryMetrics 
        assets={assets} 
        attackCyclesBlocked={attackCyclesBlocked} 
      />

      {/* Dashboard Grid split into Assets Guard Panel & Live Log Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Monitored Assets Guard Panel (LEFT columns) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg">
            
            {/* Header with audio and controller filters */}
            <div className="flex items-center justify-between border-b border-[#30363D] pb-3 mb-4">
              <div>
                <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider flex items-center space-x-1.5">
                  <Shield className="h-4 w-4 text-indigo-400" />
                  <span>CipherX Monitored Fleet Asset Deck</span>
                </h4>
                <p className="text-[8.5px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">
                  COMPREHENSIVE FLEET: WEBSITES, ENDPOINTS, MAILS, AND PHONES
                </p>
              </div>
              
              <button
                onClick={() => setAudioEnabled(!audioEnabled)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  audioEnabled 
                    ? "bg-indigo-950/20 border-indigo-500/30 text-indigo-400 hover:bg-indigo-950/40" 
                    : "bg-[#0D0F12] border-[#30363D] text-slate-500 hover:text-slate-300"
                }`}
                title={audioEnabled ? "Disable Audible Warning Buzzers" : "Enable Audible Warning Buzzers"}
              >
                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            </div>

            {/* Assets Deck Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-[#30363D] text-slate-500 text-[10px] uppercase select-none">
                    <th className="pb-2.5 font-bold">Identity Asset / Query Target</th>
                    <th className="pb-2.5 font-bold text-center">Status Index</th>
                    <th className="pb-2.5 font-bold text-center">Threat Risk</th>
                    <th className="pb-2.5 font-bold text-right">Traffic Rates</th>
                    <th className="pb-2.5 font-bold text-right">Forensic Actions / Defense Ops</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#30363D]/40">
                  {assets.map((asset) => {
                    const isScanning = auditingId === asset.id;
                    const cleanTarget = asset.target.length > 22 ? asset.target.substring(0, 20) + "..." : asset.target;
                    
                    return (
                      <tr key={asset.id} className="hover:bg-slate-900/10 transition-colors">
                        {/* Name & Target Target */}
                        <td className="py-3.5 pr-2">
                          <div className="flex items-center space-x-2.5">
                            <div className="h-7 w-7 rounded-lg bg-[#0D0F12] border border-[#30363D] flex items-center justify-center shrink-0">
                              {getAssetIcon(asset.type)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-white font-bold tracking-tight text-xs truncate leading-normal">{asset.name}</p>
                              <p className="text-[10px] text-slate-400 font-semibold select-all break-all leading-none mt-0.5" title={asset.target}>
                                {cleanTarget}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Status indices indicators */}
                        <td className="py-3.5 text-center">
                          {asset.status === "clean" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-bold bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 capitalize">
                              SAFE
                            </span>
                          )}
                          {asset.status === "defending" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-bold bg-indigo-950/40 border border-indigo-500/30 text-indigo-400 capitalize">
                              DEFENDING
                            </span>
                          )}
                          {asset.status === "under_attack" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-extrabold bg-red-950/40 border border-red-500/40 text-red-400 capitalize animate-pulse">
                              UNDER ATTACK
                            </span>
                          )}
                          {asset.status === "compromised" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-extrabold bg-indigo-950/60 border border-indigo-550/30 text-indigo-300 capitalize">
                              BREACH FOUND
                            </span>
                          )}
                        </td>

                        {/* Custom Threat bar */}
                        <td className="py-3.5 text-center px-2">
                          <div className="flex items-center justify-center space-x-1.5">
                            <div className="w-12 bg-slate-800 h-1.5 rounded overflow-hidden">
                              <div 
                                className={`h-full rounded ${
                                  asset.threatScore > 75 ? "bg-red-500" : asset.threatScore > 35 ? "bg-amber-500" : "bg-emerald-500"
                                }`}
                                style={{ width: `${asset.threatScore}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-300">{asset.threatScore}%</span>
                          </div>
                        </td>

                        {/* Real-time rates */}
                        <td className="py-3.5 text-right font-mono">
                          <p className="text-white text-[11px] font-bold leading-normal">{asset.packetRate} pps</p>
                          <p className="text-[9px] text-slate-500 font-semibold leading-none mt-0.5">{asset.bandwidthMbps} Mbps</p>
                        </td>

                        {/* Diagnostic scan / trigger trigger ops */}
                        <td className="py-3.5 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            {/* Deep scan integrated auditor button */}
                            <button
                              onClick={() => handleDeepAuditCheck(asset)}
                              disabled={isScanning}
                              className="bg-[#0D0F12] hover:bg-[#1C2128] disabled:text-slate-600 text-slate-300 border border-[#30363D] hover:border-indigo-500/50 p-1.5 rounded-lg transition-all cursor-pointer flex items-center justify-center"
                              title="Engage live OSINT deep-scan probe"
                            >
                              <RefreshCw className={`h-3.5 w-3.5 ${isScanning ? "animate-spin text-indigo-400" : ""}`} />
                            </button>

                            {/* Simulated attack vector toggle */}
                            {asset.status === "under_attack" ? (
                              <button
                                onClick={() => handleMitigateAttack(asset.id)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-[9px] px-2.5 py-1 rounded border border-emerald-450/20 uppercase transition-all cursor-pointer"
                                title="Engage firewall scrubbing"
                              >
                                Block Attack
                              </button>
                            ) : (
                              <button
                                onClick={() => handleSimulateAttack(asset.id)}
                                className="bg-[#1C2128] hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-[#30363D] hover:border-red-550/25 font-sans font-semibold text-[9px] px-2.5 py-1 rounded uppercase transition-all cursor-pointer"
                                title="Synthesize custom test-attack on this endpoint"
                              >
                                Test Probe
                              </button>
                            )}

                            {/* Remove Asset button */}
                            <button
                              onClick={() => handleRemoveAsset(asset.id, asset.name)}
                              className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-950/10 transition-colors cursor-pointer"
                              title="Deregister this asset"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Asset registry form */}
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg font-sans">
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider mb-2.5">
              Monitor New Identity/Endpoint Node
            </h4>
            
            <form onSubmit={handleAddAsset} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-4 space-y-1 text-left">
                <label className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                  Identifier Name Label
                </label>
                <input
                  type="text"
                  placeholder="e.g. Finance API Gateway"
                  value={newAssetName}
                  onChange={(e) => setNewAssetName(e.target.value)}
                  className="w-full bg-[#0D0F12] border border-[#30363D] px-2.5 py-1.5 rounded-lg text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-650"
                />
              </div>

              <div className="sm:col-span-3 space-y-1 text-left">
                <label className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                  Asset Classification Type
                </label>
                <select
                  value={newAssetType}
                  onChange={(e) => setNewAssetType(e.target.value as AssetType)}
                  className="w-full bg-[#0D0F12] border border-[#30363D] px-2 py-1.5 rounded-lg text-xs font-mono text-slate-200 outline-none focus:border-indigo-500/80 transition-all cursor-pointer"
                >
                  <option value="website">Website (Domain)</option>
                  <option value="network">Network IP / Node</option>
                  <option value="email">Email address</option>
                  <option value="phone">Phone number</option>
                </select>
              </div>

              <div className="sm:col-span-3 space-y-1 text-left">
                <label className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                  Scope Query Target
                </label>
                <input
                  type="text"
                  placeholder={
                    newAssetType === "website" ? "site.com" :
                    newAssetType === "network" ? "192.168.1.10" :
                    newAssetType === "email" ? "admin@domain.com" : "+15550212344"
                  }
                  value={newAssetTarget}
                  onChange={(e) => setNewAssetTarget(e.target.value)}
                  className="w-full bg-[#0D0F12] border border-[#30363D] px-2.5 py-1.5 rounded-lg text-xs font-mono text-slate-200 outline-none focus:border-indigo-500 transition-all placeholder-slate-650"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-650 hover:bg-indigo-550 border border-indigo-500/20 text-white font-sans font-bold text-xs py-1.5 rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 hover:scale-[1.01]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>REGISTER</span>
                </button>
              </div>
            </form>

            {formError && (
              <p className="text-[10px] font-mono text-red-400 mt-2 text-left bg-red-950/20 px-2 py-1.5 rounded border border-red-500/15">
                WARNING_FAULT: {formError}
              </p>
            )}
          </div>

        </div>

        {/* Live console scroll panel (RIGHT columns) */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <LiveConsoleLogs logs={logs} onClearLogs={() => setLogs([])} />
          
          {/* Diagnostic Guide Tip box */}
          <div className="bg-[#161B22] border border-[#30363D]/80 rounded-xl p-4 mt-4 shadow text-left flex items-start space-x-2.5">
            <Info className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-[10px] text-slate-400 font-mono space-y-1.5 leading-normal">
              <span className="font-sans font-extrabold text-white text-[11px] block uppercase">MONITOR OPERATIONAL RULES:</span>
              <p>1. Background engine automatically monitors baseline status.</p>
              <p>2. Toggle **Test Probe** to simulate live attacks on target indices.</p>
              <p>3. Tap the **Refresh Icon** on any asset row to query real-world databases (VirusTotal/Leak Directories).</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
