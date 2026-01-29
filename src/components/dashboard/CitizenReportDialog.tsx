import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNoiseStore } from "@/store/noiseStore";
import { MessageSquare, CheckCircle } from "lucide-react";

const CitizenReportDialog = () => {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [noiseType, setNoiseType] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const { addReport } = useNoiseStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!noiseType || !location) return;

    addReport({
      noiseType,
      location,
      description,
    });

    setSubmitted(true);
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setNoiseType("");
      setLocation("");
      setDescription("");
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <MessageSquare className="w-4 h-4" />
          Report Noise
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border">
        {submitted ? (
          <div className="py-12 text-center">
            <CheckCircle className="w-16 h-16 text-status-safe mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Report Submitted</h3>
            <p className="text-muted-foreground">
              Thank you for your report. Authorities have been notified.
            </p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Report Noise Disturbance</DialogTitle>
              <DialogDescription>
                Submit a noise complaint to notify local authorities.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label htmlFor="noiseType">Type of Noise</Label>
                <Select value={noiseType} onValueChange={setNoiseType} required>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select noise type" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Party / DJ">Party / DJ</SelectItem>
                    <SelectItem value="Construction">Construction</SelectItem>
                    <SelectItem value="Traffic">Traffic</SelectItem>
                    <SelectItem value="Industrial">Industrial</SelectItem>
                    <SelectItem value="Neighborhood">Neighborhood</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter address or landmark"
                  className="bg-secondary border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide additional details about the noise..."
                  className="bg-secondary border-border min-h-[100px]"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Submit Report
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CitizenReportDialog;
