import { Card } from "@/components/ui/card";
import { NoiseReading } from "@/types/noise";
import { getStatusColor, getStatusBgColor } from "@/lib/noiseUtils";
import { Volume2, VolumeX, Volume1 } from "lucide-react";

interface NoiseMeterProps {
  reading: NoiseReading | null;
  isMonitoring: boolean;
  allowedLimit: number;
}

const NoiseMeter = ({ reading, isMonitoring, allowedLimit }: NoiseMeterProps) => {
  const dB = reading?.dB || 0;
  const status = reading?.status || "silent";
  const percentage = Math.min(100, (dB / 120) * 100);
  const limitPercentage = (allowedLimit / 120) * 100;

  const getVolumeIcon = () => {
    if (dB <= 30) return VolumeX;
    if (dB <= 60) return Volume1;
    return Volume2;
  };

  const VolumeIcon = getVolumeIcon();

  return (
    <Card className="bg-card border-border p-8">
      <div className="text-center mb-8">
        <div className={`inline-flex items-center gap-3 ${getStatusColor(status)}`}>
          <VolumeIcon className="w-8 h-8" />
          <span className="text-7xl font-bold font-mono tracking-tight">
            {isMonitoring ? dB : "--"}
          </span>
          <span className="text-2xl text-muted-foreground self-end mb-2">dB</span>
        </div>
        <p className={`text-lg capitalize mt-2 ${getStatusColor(status)}`}>
          {isMonitoring ? status : "Not Monitoring"}
        </p>
      </div>

      {/* Meter Bar */}
      <div className="relative h-8 bg-secondary rounded-full overflow-hidden">
        {/* Limit Marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-foreground z-20"
          style={{ left: `${limitPercentage}%` }}
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-muted-foreground">
            Limit: {allowedLimit} dB
          </div>
        </div>

        {/* Background Gradient */}
        <div className="absolute inset-0 flex">
          <div className="w-[25%] bg-gradient-to-r from-status-safe/30 to-status-safe/50" />
          <div className="w-[17%] bg-gradient-to-r from-status-safe/50 to-status-warning/50" />
          <div className="w-[17%] bg-gradient-to-r from-status-warning/50 to-status-danger/50" />
          <div className="w-[17%] bg-gradient-to-r from-status-danger/50 to-status-critical/50" />
          <div className="w-[24%] bg-status-critical/50" />
        </div>

        {/* Fill Bar */}
        {isMonitoring && (
          <div
            className={`absolute top-0 left-0 bottom-0 transition-all duration-500 ease-out ${getStatusBgColor(status)} ${status === "critical" ? "pulse-critical" : ""}`}
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>

      {/* Scale */}
      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
        <span>0</span>
        <span>30</span>
        <span>50</span>
        <span>70</span>
        <span>90</span>
        <span>120</span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-status-safe" />
          <span className="text-muted-foreground">Safe</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-status-warning" />
          <span className="text-muted-foreground">Warning</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-status-danger" />
          <span className="text-muted-foreground">High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-status-critical" />
          <span className="text-muted-foreground">Critical</span>
        </div>
      </div>
    </Card>
  );
};

export default NoiseMeter;
