import { useState, useEffect, useCallback, useRef } from "react";
import { NoiseReading, AreaType, NoiseHistory } from "@/types/noise";
import { getNoiseStatus, isViolation, classifyNoiseSource, getSimulatedLocation } from "@/lib/noiseUtils";

interface UseNoiseMonitorReturn {
  isMonitoring: boolean;
  currentReading: NoiseReading | null;
  history: NoiseHistory;
  startMonitoring: () => Promise<void>;
  stopMonitoring: () => void;
  permissionDenied: boolean;
}

export function useNoiseMonitor(selectedArea: AreaType): UseNoiseMonitorReturn {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [currentReading, setCurrentReading] = useState<NoiseReading | null>(null);
  const [readings, setReadings] = useState<NoiseReading[]>([]);
  const [permissionDenied, setPermissionDenied] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const calculateDecibels = useCallback((dataArray: Uint8Array): number => {
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      const normalized = (dataArray[i] - 128) / 128;
      sum += normalized * normalized;
    }
    const rms = Math.sqrt(sum / dataArray.length);
    // Convert RMS to approximate decibels (calibrated for demo purposes)
    const dB = Math.max(20, Math.min(120, 20 * Math.log10(rms * 100 + 0.001) + 60));
    return Math.round(dB);
  }, []);

  const createReading = useCallback((dB: number): NoiseReading => {
    const location = getSimulatedLocation();
    const status = getNoiseStatus(dB);
    const noiseSource = classifyNoiseSource(dB, selectedArea);
    const violation = isViolation(dB, selectedArea);

    return {
      id: Date.now().toString(),
      dB,
      timestamp: new Date(),
      area: selectedArea,
      location,
      status,
      noiseSource,
      isViolation: violation,
    };
  }, [selectedArea]);

  const startMonitoring = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      setIsMonitoring(true);
      setPermissionDenied(false);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      // Update reading every 2 seconds
      intervalRef.current = setInterval(() => {
        analyser.getByteTimeDomainData(dataArray);
        const dB = calculateDecibels(dataArray);
        const reading = createReading(dB);
        
        setCurrentReading(reading);
        setReadings(prev => {
          const updated = [reading, ...prev].slice(0, 50);
          return updated;
        });
      }, 2000);

      // Initial reading
      analyser.getByteTimeDomainData(dataArray);
      const initialDb = calculateDecibels(dataArray);
      const initialReading = createReading(initialDb);
      setCurrentReading(initialReading);
      setReadings(prev => [initialReading, ...prev]);

    } catch (error) {
      console.error("Error accessing microphone:", error);
      setPermissionDenied(true);
    }
  }, [calculateDecibels, createReading]);

  const stopMonitoring = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    setIsMonitoring(false);
  }, []);

  // Calculate history stats
  const history: NoiseHistory = {
    readings,
    peakToday: readings.length > 0 ? Math.max(...readings.map(r => r.dB)) : 0,
    violationCount: readings.filter(r => r.isViolation).length,
    trend: readings.length >= 3
      ? readings[0].dB > readings[2].dB
        ? "increasing"
        : readings[0].dB < readings[2].dB
        ? "decreasing"
        : "stable"
      : "stable",
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopMonitoring();
    };
  }, [stopMonitoring]);

  return {
    isMonitoring,
    currentReading,
    history,
    startMonitoring,
    stopMonitoring,
    permissionDenied,
  };
}
