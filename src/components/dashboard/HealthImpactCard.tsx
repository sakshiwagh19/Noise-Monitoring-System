import { Card } from "@/components/ui/card";
import { getHealthImpact } from "@/lib/noiseUtils";
import { Heart, AlertTriangle, Shield, Skull } from "lucide-react";

interface HealthImpactCardProps {
  dB: number;
}

const HealthImpactCard = ({ dB }: HealthImpactCardProps) => {
  const impact = getHealthImpact(dB);

  const getIcon = () => {
    switch (impact.level) {
      case "safe":
        return Shield;
      case "mild":
        return Heart;
      case "high":
        return AlertTriangle;
      case "critical":
        return Skull;
    }
  };

  const getColors = () => {
    switch (impact.level) {
      case "safe":
        return {
          bg: "bg-status-safe/20",
          text: "text-status-safe",
          border: "border-status-safe/30",
          glow: "glow-safe",
        };
      case "mild":
        return {
          bg: "bg-status-warning/20",
          text: "text-status-warning",
          border: "border-status-warning/30",
          glow: "glow-warning",
        };
      case "high":
        return {
          bg: "bg-status-danger/20",
          text: "text-status-danger",
          border: "border-status-danger/30",
          glow: "glow-danger",
        };
      case "critical":
        return {
          bg: "bg-status-critical/20",
          text: "text-status-critical",
          border: "border-status-critical/30",
          glow: "glow-critical pulse-critical",
        };
    }
  };

  const Icon = getIcon();
  const colors = getColors();

  return (
    <Card className={`bg-card border-2 ${colors.border} p-6`}>
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0 ${colors.glow}`}>
          <Icon className={`w-7 h-7 ${colors.text}`} />
        </div>
        <div>
          <h3 className="text-sm text-muted-foreground mb-1">Health Impact</h3>
          <p className={`text-xl font-semibold ${colors.text} mb-2`}>{impact.message}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{impact.description}</p>
        </div>
      </div>
    </Card>
  );
};

export default HealthImpactCard;
