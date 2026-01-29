import { NoiseReading } from "@/types/noise";
import { AlertTriangle, Bell, MapPin } from "lucide-react";
import { AREA_LABELS } from "@/lib/noiseUtils";

interface ViolationAlertProps {
  reading: NoiseReading;
}

const ViolationAlert = ({ reading }: ViolationAlertProps) => {
  return (
    <div className="mb-6 p-6 bg-status-critical/10 border-2 border-status-critical/50 rounded-xl animate-scale-in pulse-critical">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-status-critical/20 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-8 h-8 text-status-critical" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-status-critical">NOISE VIOLATION DETECTED</h3>
            <Bell className="w-5 h-5 text-status-critical animate-bounce" />
          </div>
          <p className="text-foreground mb-3">
            Current noise level of <span className="font-bold text-status-critical">{reading.dB} dB</span> exceeds 
            the allowed limit for {AREA_LABELS[reading.area]}.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {reading.location.area}
            </div>
            <div>
              Source: <span className="text-foreground">{reading.noiseSource}</span>
            </div>
            <div>
              Status: <span className="text-status-critical font-medium capitalize">{reading.status}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViolationAlert;
