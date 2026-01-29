import { Card } from "@/components/ui/card";
import { AreaType } from "@/types/noise";
import { AREA_LABELS, AREA_LIMITS } from "@/lib/noiseUtils";
import { Building2, GraduationCap, Home, Store, Music } from "lucide-react";

interface AreaSelectorProps {
  selectedArea: AreaType | null;
  onSelectArea: (area: AreaType) => void;
  nightMode: boolean;
}

const areaIcons: Record<AreaType, React.ComponentType<{ className?: string }>> = {
  hospital: Building2,
  school: GraduationCap,
  residential: Home,
  commercial: Store,
  party: Music,
};

const areaColors: Record<AreaType, string> = {
  hospital: "bg-status-critical/20 text-status-critical border-status-critical/30",
  school: "bg-status-warning/20 text-status-warning border-status-warning/30",
  residential: "bg-status-safe/20 text-status-safe border-status-safe/30",
  commercial: "bg-primary/20 text-primary border-primary/30",
  party: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const AreaSelector = ({ selectedArea, onSelectArea, nightMode }: AreaSelectorProps) => {
  const areas: AreaType[] = ["hospital", "school", "residential", "commercial", "party"];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {areas.map((area) => {
        const Icon = areaIcons[area];
        const limits = AREA_LIMITS[area];
        const currentLimit = nightMode ? limits.night : limits.day;
        const isSelected = selectedArea === area;

        return (
          <Card
            key={area}
            onClick={() => onSelectArea(area)}
            className={`
              p-6 cursor-pointer transition-all duration-300 border-2
              ${isSelected ? areaColors[area] : "bg-card border-border hover:border-primary/50"}
              ${isSelected ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}
              card-hover
            `}
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${isSelected ? "" : "bg-secondary"}`}>
                <Icon className={`w-7 h-7 ${isSelected ? "" : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{AREA_LABELS[area]}</h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Limit:</span>
                  <span className="font-mono font-medium text-primary">{currentLimit} dB</span>
                  {nightMode && (
                    <span className="text-xs text-muted-foreground">(night)</span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default AreaSelector;
