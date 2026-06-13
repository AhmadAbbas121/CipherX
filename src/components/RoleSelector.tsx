import React from "react";
import { User, ShieldAlert, Landmark, Building, HelpCircle } from "lucide-react";
import { UserRole } from "../types";

interface RoleSelectorProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
}

export default function RoleSelector({ currentRole, onChangeRole }: RoleSelectorProps) {
  const roles = [
    {
      id: "citizen" as UserRole,
      title: "Citizen Portal",
      subtitle: "Personal threat scan",
      desc: "Monitor identities, emails, hashes, and secure credentials.",
      icon: User,
      colorClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      activeColorClass: "bg-emerald-950/40 border-emerald-500 text-emerald-300 shadow shadow-emerald-500/20"
    },
    {
      id: "legal" as UserRole,
      title: "Legal Intelligence",
      subtitle: "Litigation & forensic holds",
      desc: "Breach timelines, legal advisories, disclosure liability reporting.",
      icon: ShieldAlert,
      colorClass: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
      activeColorClass: "bg-indigo-950/40 border-indigo-500 text-indigo-300 shadow shadow-indigo-500/20"
    },
    {
      id: "government" as UserRole,
      title: "Government Portal",
      subtitle: "Critical assets & APT",
      desc: "National attack heatmaps, sector risk metrics, APT actor dossier.",
      icon: Landmark,
      colorClass: "text-red-400 bg-red-500/10 border-red-500/30",
      activeColorClass: "bg-red-950/40 border-red-500 text-red-300 shadow shadow-red-500/20"
    },
    {
      id: "enterprise" as UserRole,
      title: "Enterprise SOC",
      subtitle: "Continuous posture scan",
      desc: "Domain threat vector monitoring, employee exposures, CVE impact.",
      icon: Building,
      colorClass: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      activeColorClass: "bg-amber-950/40 border-amber-500 text-amber-300 shadow shadow-amber-500/20"
    }
  ];

  return (
    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-sans font-semibold text-white text-sm uppercase tracking-wider">Access Control Center</h3>
          <p className="font-mono text-[10px] text-slate-400">SELECT INTELLIGENCE PROFILE</p>
        </div>
        <div className="h-6 w-6 rounded-full bg-[#0D0F12] border border-[#30363D] flex items-center justify-center text-slate-500" title="Switch roles to view custom cybersecurity toolsets.">
          <HelpCircle className="h-3.5 w-3.5" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {roles.map(role => {
          const IconComponent = role.icon;
          const isActive = currentRole === role.id;
          return (
            <button
              key={role.id}
              onClick={() => onChangeRole(role.id)}
              className={`text-left p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between h-36 ${
                isActive ? role.activeColorClass : "bg-[#0D0F12] hover:bg-[#1C2128] border-[#30363D] text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className={`p-2 rounded-md ${role.colorClass} border`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                {isActive && (
                  <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-ping"></span>
                )}
              </div>
              <div className="mt-4">
                <p className="font-sans font-bold text-xs leading-none text-white">{role.title}</p>
                <p className="font-mono text-[9px] text-slate-400 leading-none mt-1 uppercase tracking-wider">{role.subtitle}</p>
                <p className="text-[10px] text-slate-500 font-sans mt-2 line-clamp-2 leading-tight">{role.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
