import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, ArrowLeft, Moon, Sun } from "lucide-react";
import { AreaType } from "@/types/noise";
import { isNightTime, getAllowedLimit, AREA_LABELS } from "@/lib/noiseUtils";
import { useNoiseMonitor } from "@/hooks/useNoiseMonitor";
import { useNoiseStore } from "@/store/noiseStore";
import AreaSelector from "@/components/dashboard/AreaSelector";
import NoiseMeter from "@/components/dashboard/NoiseMeter";
import GoButton from "@/components/dashboard/GoButton";
import HealthImpactCard from "@/components/dashboard/HealthImpactCard";
import NoiseHistoryCard from "@/components/dashboard/NoiseHistoryCard";
import NoiseInfoPanel from "@/components/dashboard/NoiseInfoPanel";
import CitizenReportDialog from "@/components/dashboard/CitizenReportDialog";
import ViolationAlert from "@/components/dashboard/ViolationAlert";

const UserDashboard = () => {
  const [selectedArea, setSelectedArea] = useState<AreaType | null>(null);
  const [nightMode, setNightMode] = useState(isNightTime());

  const {
    isMonitoring,
    currentReading,
    history,
    startMonitoring,
    stopMonitoring,
    permissionDenied,
  } = useNoiseMonitor(selectedArea || "residential");

  const { addViolation } = useNoiseStore();

  // Update night mode every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setNightMode(isNightTime());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Handle violations
  useEffect(() => {
    if (currentReading?.isViolation) {
      addViolation(currentReading);
    }
  }, [currentReading, addViolation]);

  const handleGoClick = async () => {
    if (isMonitoring) {
      stopMonitoring();
    } else {
      await startMonitoring();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xl font-bold text-gradient">NoiseSense</span>
                <span className="text-muted-foreground ml-2 text-sm">Dashboard</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Night Mode Indicator */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${nightMode ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
              {nightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="text-sm font-medium">
                {nightMode ? "Night Rules Active" : "Day Mode"}
              </span>
            </div>

            <CitizenReportDialog />

            <Link to="/admin">
              <Button variant="outline" size="sm">
                Admin Portal
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Area Selection Required */}
        {!selectedArea ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Select Monitoring Area</h1>
              <p className="text-muted-foreground">
                Choose the area type to apply appropriate noise limits
              </p>
            </div>
            <AreaSelector
              selectedArea={selectedArea}
              onSelectArea={setSelectedArea}
              nightMode={nightMode}
            />
          </div>
        ) : (
          <>
            {/* Violation Alert */}
            {currentReading?.isViolation && (
              <ViolationAlert reading={currentReading} />
            )}

            {/* Main Dashboard Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Column - Controls & Meter */}
              <div className="lg:col-span-2 space-y-6">
                {/* Area Info Bar */}
                <Card className="bg-card border-border p-4">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">Monitoring:</span>
                      <span className="font-semibold text-foreground">{AREA_LABELS[selectedArea]}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">Limit:</span>
                      <span className="font-semibold text-primary">{getAllowedLimit(selectedArea)} dB</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          stopMonitoring();
                          setSelectedArea(null);
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Change Area
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* GO Button */}
                <GoButton
                  isMonitoring={isMonitoring}
                  onClick={handleGoClick}
                  permissionDenied={permissionDenied}
                />

                {/* Noise Meter */}
                <NoiseMeter
                  reading={currentReading}
                  isMonitoring={isMonitoring}
                  allowedLimit={selectedArea ? getAllowedLimit(selectedArea) : 0}
                />

                {/* Noise Info Panel */}
                {currentReading && (
                  <NoiseInfoPanel reading={currentReading} />
                )}
              </div>

              {/* Right Column - Stats & Health */}
              <div className="space-y-6">
                {/* Health Impact Card */}
                <HealthImpactCard dB={currentReading?.dB || 0} />

                {/* Noise History */}
                <NoiseHistoryCard history={history} />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
