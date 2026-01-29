import { Card } from "@/components/ui/card";
import { NoiseReading } from "@/types/noise";
import { MapPin, Clock, Radio, AlertTriangle } from "lucide-react";
import { AREA_LABELS, formatTime, getAllowedLimit } from "@/lib/noiseUtils";
import { Badge } from "@/components/ui/badge";

interface NoiseInfoPanelProps {
  reading: NoiseReading;
}

const NoiseInfoPanel = ({ reading }: NoiseInfoPanelProps) => {
  const allowedLimit = getAllowedLimit(reading.area);

  return (
    <Card className="bg-card border-border p-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Location */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="text-sm text-muted-foreground mb-1">Location</h4>
            <p className="text-foreground font-medium text-sm">{reading.location.area}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {reading.location.lat.toFixed(4)}, {reading.location.lng.toFixed(4)}
            </p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <h4 className="text-sm text-muted-foreground mb-1">Last Update</h4>
            <p className="text-foreground font-medium font-mono">{formatTime(reading.timestamp)}</p>
          </div>
        </div>

        {/* Noise Source */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-status-warning/20 flex items-center justify-center flex-shrink-0">
            <Radio className="w-5 h-5 text-status-warning" />
          </div>
          <div>
            <h4 className="text-sm text-muted-foreground mb-1">Likely Noise Source</h4>
            <p className="text-foreground font-medium">{reading.noiseSource}</p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${reading.isViolation ? 'bg-status-critical/20' : 'bg-status-safe/20'}`}>
            <AlertTriangle className={`w-5 h-5 ${reading.isViolation ? 'text-status-critical' : 'text-status-safe'}`} />
          </div>
          <div>
            <h4 className="text-sm text-muted-foreground mb-1">Violation Status</h4>
            {reading.isViolation ? (
              <Badge variant="destructive" className="bg-status-critical">
                Violation ({reading.dB} dB &gt; {allowedLimit} dB)
              </Badge>
            ) : (
              <Badge className="bg-status-safe text-primary-foreground">
                Within Limit
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Authority Notification */}
      {reading.isViolation && (
        <div className="mt-6 p-4 bg-status-critical/10 border border-status-critical/30 rounded-lg flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-status-critical flex-shrink-0" />
          <div>
            <p className="text-foreground font-medium">Authorities notified with location details</p>
            <p className="text-sm text-muted-foreground">
              Alert sent to nearest authority for {AREA_LABELS[reading.area]}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default NoiseInfoPanel;
