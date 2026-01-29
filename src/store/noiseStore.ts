import { create } from "zustand";
import { Violation, CitizenReport, NoiseReading } from "@/types/noise";

interface NoiseStore {
  violations: Violation[];
  reports: CitizenReport[];
  addViolation: (reading: NoiseReading) => void;
  addReport: (report: Omit<CitizenReport, "id" | "timestamp" | "status">) => void;
  updateViolationStatus: (id: string, status: Violation["status"]) => void;
  updateReportStatus: (id: string, status: CitizenReport["status"]) => void;
}

export const useNoiseStore = create<NoiseStore>((set, get) => ({
  violations: [],
  reports: [],

  addViolation: (reading: NoiseReading) => {
    const existingViolations = get().violations.filter(
      v => v.reading.area === reading.area && v.status !== "resolved"
    );

    const escalationLevel = Math.min(3, existingViolations.length + 1) as 1 | 2 | 3;

    const violation: Violation = {
      id: Date.now().toString(),
      reading,
      escalationLevel,
      authorityNotified: escalationLevel >= 2 || reading.status === "critical",
      status: "pending",
      createdAt: new Date(),
    };

    set(state => ({
      violations: [violation, ...state.violations].slice(0, 100),
    }));
  },

  addReport: (report) => {
    const newReport: CitizenReport = {
      id: Date.now().toString(),
      ...report,
      timestamp: new Date(),
      status: "pending",
    };

    set(state => ({
      reports: [newReport, ...state.reports].slice(0, 100),
    }));
  },

  updateViolationStatus: (id, status) => {
    set(state => ({
      violations: state.violations.map(v =>
        v.id === id ? { ...v, status } : v
      ),
    }));
  },

  updateReportStatus: (id, status) => {
    set(state => ({
      reports: state.reports.map(r =>
        r.id === id ? { ...r, status } : r
      ),
    }));
  },
}));
