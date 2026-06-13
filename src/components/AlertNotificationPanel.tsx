import React, { useState } from "react";
import { Bell, Mail, Phone, Flame, CheckCircle, Info, Settings, AlertTriangle, X } from "lucide-react";

interface AlertNotificationPanelProps {
  onClose: () => void;
  unseenAlertsCount: number;
  onClearAlerts: () => void;
}

const CONSTANT_ALERTS = [
  {
    id: "al-101",
    source: "Equifax Database Mirror Sync",
    type: "SSN & Birth Record",
    severity: "critical",
    date: "03:15 UTC",
    msg: "Automatic honeypot alarm: 2 active credential leaks discovered mapping executive identity folders."
  },
  {
    id: "al-102",
    source: "Apollo.io OSINT Harvest",
    type: "Professional Mail Index",
    severity: "medium",
    date: "02:08 UTC",
    msg: "Uncovered 14,000 corporate staff addresses associated with civil litigative domains."
  },
  {
    id: "al-103",
    source: "Exposed S3 Backdoor",
    type: "API Secret Key Token",
    severity: "high",
    date: "01:14 UTC",
    msg: "Internal GitHub commit scan detected public exposure of cloud server master decryption chains."
  }
];

export default function AlertNotificationPanel({ onClose, unseenAlertsCount, onClearAlerts }: AlertNotificationPanelProps) {
  const [channels, setChannels] = useState({
    inApp: true,
    email: false,
    sms: false,
    push: false
  });
  const [emailValue, setEmailValue] = useState("ahmadabbas.revasiya@gmail.com");
  const [phoneValue, setPhoneValue] = useState("+1 (555) 901-2024");
  const [isConfigured, setIsConfigured] = useState(false);

  const handleSaveChannels = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfigured(true);
    setTimeout(() => {
      setIsConfigured(false);
    }, 3000);
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "critical": return "border-red-500/50 bg-red-950/20 text-red-300";
      case "high": return "border-orange-500/50 bg-orange-950/20 text-orange-300";
      default: return "border-slate-800 bg-slate-900/60 text-slate-300";
    }
  };

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-2xl space-y-4 select-none">
      <div className="flex items-center justify-between border-b border-[#30363D] pb-3">
        <div className="flex items-center space-x-2">
          <Bell className="h-4 w-4 text-indigo-400 animate-pulse" />
          <div>
            <h4 className="font-sans font-bold text-white text-xs uppercase">Threat Alert Routing Configuration</h4>
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">INSTANT DISPATCH SYSTEM</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-slate-200 p-1 cursor-pointer transition-all"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Notification settings panel */}
        <div className="bg-[#0D0F12]/35 border border-[#30363D] rounded-lg p-3.5 space-y-3.5">
          <div className="flex items-center space-x-1.5 text-slate-200">
            <Settings className="h-4 w-4 text-slate-400" />
            <h5 className="font-sans font-semibold text-xs text-white">Configure Active Channels</h5>
          </div>

          <form onSubmit={handleSaveChannels} className="space-y-3">
            <div className="space-y-2">
              <label className="flex items-center justify-between p-2 rounded bg-[#0D0F12] border border-[#30363D] font-mono text-[10px] text-slate-300 cursor-pointer hover:border-slate-800">
                <span className="flex items-center space-x-2">
                  <Bell className="h-3.5 w-3.5 text-indigo-450 font-bold" />
                  <span>In-App Real-Time Toasts</span>
                </span>
                <input
                  type="checkbox"
                  checked={channels.inApp}
                  onChange={(e) => setChannels({ ...channels, inApp: e.target.checked })}
                  className="rounded border-[#30363D] text-[#818CF8] focus:ring-indigo-500 cursor-pointer h-3.5 w-3.5 bg-[#0D0F12]"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded bg-[#0D0F12] border border-[#30363D] font-mono text-[10px] text-slate-300 cursor-pointer hover:border-slate-800">
                <span className="flex items-center space-x-2">
                  <Mail className="h-3.5 w-3.5 text-amber-400" />
                  <span>Email Dispatch</span>
                </span>
                <input
                  type="checkbox"
                  checked={channels.email}
                  onChange={(e) => setChannels({ ...channels, email: e.target.checked })}
                  className="rounded border-[#30363D] text-amber-600 focus:ring-amber-500 cursor-pointer h-3.5 w-3.5 bg-[#0D0F12]"
                />
              </label>

              {channels.email && (
                <input
                  type="email"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  placeholder="Target security dispatch email..."
                  className="w-full bg-[#0D0F12] border border-[#30363D] rounded p-1.5 font-mono text-[10px] text-slate-300 outline-none focus:border-indigo-455"
                  required
                />
              )}

              <label className="flex items-center justify-between p-2 rounded bg-[#0D0F12] border border-[#30363D] font-mono text-[10px] text-slate-300 cursor-pointer hover:border-slate-800">
                <span className="flex items-center space-x-2">
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  <span>SMS Pipeline Alerting</span>
                </span>
                <input
                  type="checkbox"
                  checked={channels.sms}
                  onChange={(e) => setChannels({ ...channels, sms: e.target.checked })}
                  className="rounded border-[#30363D] text-emerald-600 focus:ring-emerald-500 cursor-pointer h-3.5 w-3.5 bg-[#0D0F12]"
                />
              </label>

              {channels.sms && (
                <input
                  type="text"
                  value={phoneValue}
                  onChange={(e) => setPhoneValue(e.target.value)}
                  placeholder="E.164 phone register address..."
                  className="w-full bg-[#0D0F12] border border-[#30363D] rounded p-1.5 font-mono text-[10px] text-slate-300 outline-none focus:border-indigo-400"
                  required
                />
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/20 text-white text-[10px] font-sans font-bold py-2 px-3 rounded cursor-pointer transition-all uppercase tracking-wider flex items-center justify-center space-x-1"
            >
              <CheckCircle className="h-3.5 w-3.5 text-white" />
              <span>SAVE COMPLIANCE CHANNELS</span>
            </button>

            {isConfigured && (
              <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-[10px] font-mono text-emerald-400 text-center animate-pulse">
                Channels fully locked under encryption!
              </div>
            )}
          </form>
        </div>

        {/* Live Incoming alerts listings */}
        <div className="bg-[#0D0F12]/35 border border-[#30363D] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-200 mb-2">
            <h5 className="font-sans font-semibold text-xs text-white">Live Dispatched Inbox</h5>
            <button
              onClick={onClearAlerts}
              className="text-[9px] font-mono text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              CLEAR INBOX
            </button>
          </div>

          <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1 flex-1 scrollbar-thin">
            {CONSTANT_ALERTS.map((alert) => (
              <div key={alert.id} className={`p-2.5 rounded border text-[10px] bg-[#0D0F12] leading-normal flex flex-col space-y-1 ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold tracking-wider uppercase text-[8.5px]">{alert.source}</span>
                  <span className="text-slate-500 font-mono">{alert.date}</span>
                </div>
                <p className="font-sans text-slate-300">{alert.msg}</p>
                <span className="text-[9px] font-mono py-0.5 text-slate-400 uppercase">Type: {alert.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
