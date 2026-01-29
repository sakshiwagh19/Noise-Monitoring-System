export type AreaType = "hospital" | "school" | "residential" | "commercial" | "party";

export type NoiseStatus = "silent" | "normal" | "moderate" | "high" | "critical";

export interface NoiseReading {
  id: string;
  dB: number;
  timestamp: Date;
  area: AreaType;
  location: {
    lat: number;
    lng: number;
    area: string;
  };
  status: NoiseStatus;
  noiseSource: string;
  isViolation: boolean;
}

export interface Violation {
  id: string;
  reading: NoiseReading;
  escalationLevel: 1 | 2 | 3;
  authorityNotified: boolean;
  status: "pending" | "acknowledged" | "resolved";
  createdAt: Date;
}

export interface CitizenReport {
  id: string;
  noiseType: string;
  location: string;
  description: string;
  timestamp: Date;
  status: "pending" | "investigating" | "resolved";
}

export interface NoiseHistory {
  readings: NoiseReading[];
  peakToday: number;
  violationCount: number;
  trend: "increasing" | "decreasing" | "stable";
}
