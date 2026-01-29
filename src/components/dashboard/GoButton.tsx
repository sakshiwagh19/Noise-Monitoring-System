import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, MicOff, AlertCircle } from "lucide-react";

interface GoButtonProps {
  isMonitoring: boolean;
  onClick: () => void;
  permissionDenied: boolean;
}

const GoButton = ({ isMonitoring, onClick, permissionDenied }: GoButtonProps) => {
  return (
    <Card className="bg-card border-border p-8 text-center">
      <div className="relative inline-block">
        {/* Pulse rings when monitoring */}
        {isMonitoring && (
          <>
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          </>
        )}

        <Button
          onClick={onClick}
          disabled={permissionDenied}
          className={`
            w-40 h-40 rounded-full text-2xl font-bold
            transition-all duration-300 relative z-10
            ${isMonitoring
              ? "bg-status-critical hover:bg-status-critical/90 glow-critical"
              : "bg-primary hover:bg-primary/90 glow-primary"
            }
          `}
        >
          <div className="flex flex-col items-center gap-2">
            {isMonitoring ? (
              <>
                <MicOff className="w-10 h-10" />
                <span>STOP</span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10" />
                <span>GO</span>
              </>
            )}
          </div>
        </Button>
      </div>

      <p className="mt-6 text-muted-foreground">
        {permissionDenied ? (
          <span className="flex items-center justify-center gap-2 text-status-critical">
            <AlertCircle className="w-5 h-5" />
            Microphone permission denied. Please allow access in your browser.
          </span>
        ) : isMonitoring ? (
          "Monitoring noise levels... Speak or make noise to test."
        ) : (
          "Click GO to start live noise monitoring"
        )}
      </p>
    </Card>
  );
};

export default GoButton;
