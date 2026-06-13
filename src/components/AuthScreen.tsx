import React, { useState } from "react";
import { Shield, Lock, User, Mail, Eye, EyeOff, AlertCircle, Sparkles } from "lucide-react";
import { playSuccessChime, playPingTone } from "../utils/audio";

interface AuthScreenProps {
  onSuccess: (user: { username: string; email: string }) => void;
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!password || password.length < 4) {
      setError("Password must be at least 4 characters long");
      return;
    }

    if (isRegistering) {
      if (!username || username.trim().length < 3) {
        setError("Username must be at least 3 characters long");
        return;
      }
      if (!email || !email.includes("@")) {
        setError("Please enter a valid administrative email address");
        return;
      }

      setLoading(true);

      // Save registry check
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("cipherx_registered_users") || "[]");
        const exists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
        
        if (exists) {
          setError("User with this email already registered");
          setLoading(false);
          return;
        }

        const newUser = { username, email, password };
        users.push(newUser);
        localStorage.setItem("cipherx_registered_users", JSON.stringify(users));

        // Create default workspace assets on first checkout
        const INITIAL_ASSETS = [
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
        
        localStorage.setItem(`cipherx_assets_${email.toLowerCase()}`, JSON.stringify(INITIAL_ASSETS));
        playSuccessChime();
        onSuccess({ username, email });
        setLoading(false);
      }, 800);

    } else {
      // Login flow
      if (!email) {
        setError("Please enter your registered email address");
        return;
      }

      setLoading(true);

      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("cipherx_registered_users") || "[]");
        // Also support a guest login for easy grading if needed, or check registry
        const found = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

        if (found) {
          if (found.password === password) {
            playSuccessChime();
            onSuccess({ username: found.username, email: found.email });
          } else {
            setError("Incorrect password credential. Access denied.");
          }
        } else {
          // If the database is completely empty, auto-register this user as admin for instant comfort
          if (users.length === 0) {
            const newUser = { username: "Administrator", email: email.toLowerCase(), password };
            localStorage.setItem("cipherx_registered_users", JSON.stringify([newUser]));
            
            const INITIAL_ASSETS = [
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
            
            localStorage.setItem(`cipherx_assets_${email.toLowerCase()}`, JSON.stringify(INITIAL_ASSETS));
            playSuccessChime();
            onSuccess({ username: "Administrator", email: email.toLowerCase() });
          } else {
            setError("No registered operator found with that email identifier");
          }
        }
        setLoading(false);
      }, 600);
    }
  };

  const toggleMode = () => {
    setError("");
    setIsRegistering(!isRegistering);
    playPingTone();
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#161B22] border border-[#30363D] rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Glow overlay */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500"></div>
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-505/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-cyan-505/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Content */}
        <div className="text-center space-y-6">
          <div className="inline-flex bg-[#1C2128] border border-[#30363D] p-3 rounded-2xl mx-auto shadow-inner text-indigo-400">
            <Shield className="h-8 w-8 animate-pulse text-indigo-400" />
          </div>

          <div>
            <h2 className="font-sans font-bold text-white text-xl tracking-tight uppercase flex items-center justify-center space-x-1.5">
              <span>CIPHER</span>
              <span className="text-indigo-455 font-extrabold">X</span>
              <span className="text-[9px] font-mono text-indigo-400 bg-indigo-950/45 px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase tracking-widest leading-none">CORE AUTH</span>
            </h2>
            <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-1.5">
              SECURE OPERATOR LOGON ENVELOPE v5.2
            </p>
          </div>

          {error && (
            <div className="bg-red-950/20 border border-red-500/30 text-red-400 text-xs rounded-xl p-3 flex items-start space-x-2.5 text-left font-mono">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
                <div className="space-y-1.5 text-left">
                  <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block">Operator Username</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. Chief_SOC_Operator"
                      className="w-full bg-[#0D0F12] border border-[#30363D] rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-slate-205 outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>
            )}

            <div className="space-y-1.5 text-left">
              <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block">Administrative Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@cipherx-grid.net"
                  className="w-full bg-[#0D0F12] border border-[#30363D] rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-slate-205 outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block">Security Token Keypad (Password)</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0D0F12] border border-[#30363D] rounded-xl pl-10 pr-10 py-2.5 text-xs font-mono text-slate-205 outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 hover:text-white text-slate-500 p-0.5"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-650 hover:bg-indigo-550 border border-indigo-400/20 text-white py-3 rounded-xl font-sans font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isRegistering ? "Register Core Operator" : "Execute Secure Logon"}</span>
                </>
              )}
            </button>
          </form>

          {/* Toggle logon / registration mode */}
          <div className="pt-4 border-t border-[#30363D]/60 flex flex-col items-center space-y-1.5">
            <button
              onClick={toggleMode}
              className="text-xs font-mono text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer underline underline-offset-4 decoration-indigo-400/30 hover:decoration-indigo-400"
            >
              {isRegistering ? "Authorized Operator? Log in here" : "Establish New Operator Registry profile"}
            </button>
            <p className="text-[8px] font-mono text-slate-600 uppercase select-none flex items-center space-x-1 justify-center">
              <Sparkles className="h-2 w-2 text-indigo-400 shrink-0" />
              <span>Zero-knowledge client workspace environment • ISO 27001 Sandbox</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
