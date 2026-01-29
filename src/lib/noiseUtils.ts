import { AreaType, NoiseReading, Violation, CitizenReport, NoiseStatus } from "@/types/noise";

export const AREA_LIMITS: Record<AreaType, { day: number; night: number }> = {
  hospital: { day: 40, night: 30 },
  school: { day: 50, night: 40 },
  residential: { day: 55, night: 45 },
  commercial: { day: 70, night: 60 },
  party: { day: 80, night: 70 },
};

export const AREA_LABELS: Record<AreaType, string> = {
  hospital: "Hospital Zone",
  school: "School Zone",
  residential: "Residential Area",
  commercial: "Commercial Area",
  party: "Party / DJ Area",
};

export function getNoiseStatus(dB: number): NoiseStatus {
  if (dB <= 30) return "silent";
  if (dB <= 50) return "normal";
  if (dB <= 70) return "moderate";
  if (dB <= 90) return "high";
  return "critical";
}

export function getStatusColor(status: NoiseStatus): string {
  switch (status) {
    case "silent":
      return "text-status-safe";
    case "normal":
      return "text-status-safe";
    case "moderate":
      return "text-status-warning";
    case "high":
      return "text-status-danger";
    case "critical":
      return "text-status-critical";
  }
}

export function getStatusBgColor(status: NoiseStatus): string {
  switch (status) {
    case "silent":
      return "bg-status-safe";
    case "normal":
      return "bg-status-safe";
    case "moderate":
      return "bg-status-warning";
    case "high":
      return "bg-status-danger";
    case "critical":
      return "bg-status-critical";
  }
}

export function isNightTime(): boolean {
  const hour = new Date().getHours();
  return hour >= 22 || hour < 6;
}

export function getAllowedLimit(area: AreaType): number {
  const limits = AREA_LIMITS[area];
  return isNightTime() ? limits.night : limits.day;
}

export function isViolation(dB: number, area: AreaType): boolean {
  return dB > getAllowedLimit(area);
}

export function classifyNoiseSource(dB: number, area: AreaType): string {
  if (dB <= 40) return "Ambient Noise";
  if (area === "party" && dB > 70) return "Party / DJ Noise";
  if (area === "commercial" && dB > 60) return "Traffic Noise";
  if (dB > 85) return "Construction Noise";
  if (dB > 70) return "Crowd Noise";
  if (dB > 50) return "Traffic Noise";
  return "Unknown Noise";
}

export function getHealthImpact(dB: number): {
  level: "safe" | "mild" | "high" | "critical";
  message: string;
  description: string;
} {
  if (dB <= 50) {
    return {
      level: "safe",
      message: "No Health Risk",
      description: "Current noise levels are within safe limits. No adverse health effects expected.",
    };
  }
  if (dB <= 70) {
    return {
      level: "mild",
      message: "Mild Stress Risk",
      description: "Prolonged exposure may cause reduced focus, mild stress, and potential sleep disturbance.",
    };
  }
  if (dB <= 90) {
    return {
      level: "high",
      message: "High Stress Risk",
      description: "Significant health risk including high stress, sleep disturbance, anxiety, and cardiovascular strain.",
    };
  }
  return {
    level: "critical",
    message: "Hearing Damage Risk",
    description: "Immediate risk of hearing damage. Urgent action required. Prolonged exposure can cause permanent hearing loss.",
  };
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Simulated location data
export function getSimulatedLocation(): { lat: number; lng: number; area: string } {
  const locations = [
    { lat: 28.6139, lng: 77.209, area: "Connaught Place, New Delhi" },
    { lat: 19.076, lng: 72.8777, area: "Bandra, Mumbai" },
    { lat: 12.9716, lng: 77.5946, area: "MG Road, Bangalore" },
    { lat: 22.5726, lng: 88.3639, area: "Park Street, Kolkata" },
  ];
  return locations[Math.floor(Math.random() * locations.length)];
}
