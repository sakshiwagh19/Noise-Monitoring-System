import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, ArrowLeft, AlertTriangle, FileText, MapPin, Clock, CheckCircle, XCircle } from "lucide-react";
import { useNoiseStore } from "@/store/noiseStore";
import { AREA_LABELS, formatDate, getStatusColor, getStatusBgColor } from "@/lib/noiseUtils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const AdminDashboard = () => {
  const { violations, reports, updateViolationStatus, updateReportStatus } = useNoiseStore();

  const activeViolations = violations.filter(v => v.status !== "resolved");
  const escalatedViolations = violations.filter(v => v.escalationLevel >= 2 && v.status !== "resolved");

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
                <span className="text-muted-foreground ml-2 text-sm">Admin Portal</span>
              </div>
            </div>
          </div>

          <Link to="/dashboard">
            <Button variant="outline" size="sm">
              User Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-status-danger/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-status-danger" />
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">{activeViolations.length}</div>
                <div className="text-sm text-muted-foreground">Active Violations</div>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-status-critical/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-status-critical" />
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">{escalatedViolations.length}</div>
                <div className="text-sm text-muted-foreground">Escalated</div>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-status-warning/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-status-warning" />
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">{reports.filter(r => r.status === "pending").length}</div>
                <div className="text-sm text-muted-foreground">Pending Reports</div>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-status-safe/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-status-safe" />
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">
                  {violations.filter(v => v.status === "resolved").length}
                </div>
                <div className="text-sm text-muted-foreground">Resolved Today</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="violations" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="violations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Violations ({activeViolations.length})
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Citizen Reports ({reports.length})
            </TabsTrigger>
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All Records
            </TabsTrigger>
          </TabsList>

          {/* Violations Tab */}
          <TabsContent value="violations" className="space-y-4">
            {activeViolations.length === 0 ? (
              <Card className="bg-card border-border p-12 text-center">
                <CheckCircle className="w-16 h-16 text-status-safe mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Active Violations</h3>
                <p className="text-muted-foreground">All areas are within noise limits</p>
              </Card>
            ) : (
              activeViolations.map(violation => (
                <Card key={violation.id} className={`bg-card border-border p-6 ${violation.escalationLevel >= 2 ? 'border-status-critical/50' : ''}`}>
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${getStatusBgColor(violation.reading.status)}`} />
                        <span className={`text-2xl font-bold ${getStatusColor(violation.reading.status)}`}>
                          {violation.reading.dB} dB
                        </span>
                        <Badge variant={violation.escalationLevel >= 2 ? "destructive" : "secondary"}>
                          Level {violation.escalationLevel}
                        </Badge>
                        {violation.authorityNotified && (
                          <Badge variant="outline" className="border-primary text-primary">
                            Authority Notified
                          </Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {AREA_LABELS[violation.reading.area]} • {violation.reading.location.area}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(violation.createdAt)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Noise Source:</span>
                        <span className="text-foreground font-medium">{violation.reading.noiseSource}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateViolationStatus(violation.id, "acknowledged")}
                        disabled={violation.status === "acknowledged"}
                      >
                        Acknowledge
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateViolationStatus(violation.id, "resolved")}
                        className="bg-status-safe hover:bg-status-safe/90"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Resolve
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            {reports.length === 0 ? (
              <Card className="bg-card border-border p-12 text-center">
                <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Citizen Reports</h3>
                <p className="text-muted-foreground">No noise complaints have been submitted</p>
              </Card>
            ) : (
              reports.map(report => (
                <Card key={report.id} className="bg-card border-border p-6">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{report.noiseType}</Badge>
                        <Badge variant={
                          report.status === "pending" ? "destructive" :
                          report.status === "investigating" ? "secondary" : "default"
                        }>
                          {report.status}
                        </Badge>
                        <Badge variant="outline" className="border-status-warning text-status-warning">
                          Citizen Report
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {report.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(report.timestamp)}
                        </div>
                      </div>

                      {report.description && (
                        <p className="text-foreground">{report.description}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateReportStatus(report.id, "investigating")}
                        disabled={report.status !== "pending"}
                      >
                        Investigate
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateReportStatus(report.id, "resolved")}
                        className="bg-status-safe hover:bg-status-safe/90"
                        disabled={report.status === "resolved"}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Resolve
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          {/* All Records Tab */}
          <TabsContent value="all" className="space-y-4">
            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">All Violations ({violations.length})</h3>
              <div className="space-y-2">
                {violations.slice(0, 10).map(v => (
                  <div key={v.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusBgColor(v.reading.status)}`} />
                      <span className="font-medium">{v.reading.dB} dB</span>
                      <span className="text-muted-foreground">{AREA_LABELS[v.reading.area]}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={v.status === "resolved" ? "default" : "secondary"}>
                        {v.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{formatDate(v.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
