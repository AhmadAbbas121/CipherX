export type UserRole = "citizen" | "legal" | "government" | "enterprise";

export interface Breach {
  id: string;
  title: string;
  date: string;
  severity: "critical" | "high" | "medium" | "low";
  exposedData: string[];
  description: string;
  source: string;
}

export type AssetType = "website" | "network" | "email" | "phone";
export type AssetStatus = "clean" | "active_scan" | "defending" | "under_attack" | "compromised";

export interface MonitorAsset {
  id: string;
  name: string;
  type: AssetType;
  target: string;
  status: AssetStatus;
  lastCheck: string;
  packetRate: number;
  bandwidthMbps: number;
  threatScore: number;
  attackType: string | null;
  lastIncident: string | null;
}

export interface LiveEvent {
  id: string;
  timestamp: string;
  assetId: string;
  assetName: string;
  assetType: AssetType;
  type: "probe" | "attack" | "info" | "mitigated" | "compromise";
  message: string;
  severity: "low" | "medium" | "high" | "critical";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}
