import { Card } from "@/components/ui/card";
import { NoiseHistory } from "@/types/noise";
import { TrendingUp, TrendingDown, Minus, BarChart3, AlertTriangle, Activity } from "lucide-react";
import { formatTime } from "@/lib/noiseUtils";

interface NoiseHistoryCardProps {
  history: NoiseHistory;
}

const NoiseHistoryCard = ({ history }: NoiseHistoryCardProps) => {
  const getTrendIcon = () => {
    switch (history.trend) {
      case "increasing":
        return <TrendingUp className="w-5 h-5 text-status-danger" />;
      case "decreasing":
        return <TrendingDown className="w-5 h-5 text-status-safe" />;
      default:
        return <Minus className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getTrendLabel = () => {
    switch (history.trend) {
      case "increasing":
        return "Increasing";
      case "decreasing":
        return "Decreasing";
      default:
        return "Stable";
    }
  };

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        Noise History
      </h3>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-secondary rounded-lg">
          <Activity className="w-5 h-5 text-primary mx-auto mb-1" />
          <div className="text-2xl font-bold text-foreground">{history.peakToday}</div>
          <div className="text-xs text-muted-foreground">Peak dB</div>
        </div>
        <div className="text-center p-3 bg-secondary rounded-lg">
          <AlertTriangle className="w-5 h-5 text-status-danger mx-auto mb-1" />
          <div className="text-2xl font-bold text-foreground">{history.violationCount}</div>
          <div className="text-xs text-muted-foreground">Violations</div>
        </div>
        <div className="text-center p-3 bg-secondary rounded-lg">
          {getTrendIcon()}
          <div className="text-lg font-bold text-foreground mt-1">{getTrendLabel()}</div>
          <div className="text-xs text-muted-foreground">Trend</div>
        </div>
      </div>

      {/* Recent readings */}
      <div className="space-y-2">
        <h4 className="text-sm text-muted-foreground">Recent Readings</h4>
        <div className="max-h-40 overflow-y-auto space-y-1">
          {history.readings.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No readings yet</p>
          ) : (
            history.readings.slice(0, 10).map((reading, index) => (
              <div
                key={reading.id}
                className="flex items-center justify-between py-2 px-3 bg-secondary/50 rounded-lg"
              >
                <span className="text-sm text-muted-foreground font-mono">
                  {formatTime(reading.timestamp)}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`font-mono font-medium ${reading.isViolation ? 'text-status-critical' : 'text-foreground'}`}>
                    {reading.dB} dB
                  </span>
                  {reading.isViolation && (
                    <AlertTriangle className="w-4 h-4 text-status-critical" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Card>
  );
};

export default NoiseHistoryCard;
