import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Activity, Shield, BarChart3, Bell, Mic, MapPin, ArrowRight, Zap, Users, Building } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold text-gradient">NoiseSense</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Admin Portal
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Open Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-status-safe/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in-up">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Smart City Ready</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Turning Noise Into</span>
            <br />
            <span className="text-gradient">Actionable Data</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Real-time noise monitoring platform that detects, analyzes, and reports noise pollution.
            Protect communities with data-driven insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/dashboard">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary text-lg px-8 py-6">
                <Mic className="w-5 h-5 mr-2" />
                Go to Live Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/admin">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-border hover:bg-secondary">
                <Shield className="w-5 h-5 mr-2" />
                Authority Portal
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="container mx-auto mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Real-time Monitoring", value: "24/7", icon: Activity },
              { label: "Area Types", value: "5+", icon: MapPin },
              { label: "Health Analysis", value: "Live", icon: Shield },
              { label: "Alert System", value: "Instant", icon: Bell },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="glass rounded-xl p-6 text-center card-hover animate-scale-in"
                style={{ animationDelay: `${0.4 + i * 0.1}s` }}
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution Section */}
      <section className="py-20 px-6 bg-card/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Problem */}
            <div className="glass rounded-2xl p-8 border-destructive/20">
              <div className="w-12 h-12 rounded-lg bg-destructive/20 flex items-center justify-center mb-6">
                <Activity className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">The Problem</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                  Noise pollution causes hearing loss, stress, and cardiovascular issues
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                  No real-time visibility into noise levels across zones
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                  Delayed enforcement and citizen frustration
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                  Health impacts often go unnoticed until too late
                </li>
              </ul>
            </div>

            {/* Solution */}
            <div className="glass rounded-2xl p-8 border-primary/20">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Solution</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  Software-based monitoring using device microphones
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  Real-time dashboards with instant violation alerts
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  Area-specific rules with time-aware restrictions
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  Hardware-ready architecture for IoT sensor integration
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need for comprehensive noise monitoring and management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: "Live Noise Capture",
                description: "Browser-based audio capture with real-time dB conversion and visual feedback",
              },
              {
                icon: MapPin,
                title: "Zone-Based Rules",
                description: "Different noise limits for hospitals, schools, residential, commercial, and party areas",
              },
              {
                icon: BarChart3,
                title: "Health Analysis",
                description: "Live health impact assessment with risk levels and recommendations",
              },
              {
                icon: Bell,
                title: "Smart Alerts",
                description: "Escalating alert system with automatic authority notification",
              },
              {
                icon: Users,
                title: "Citizen Reports",
                description: "Allow citizens to report noise disturbances directly through the platform",
              },
              {
                icon: Building,
                title: "Smart City Ready",
                description: "Modular architecture ready for IoT sensors and city infrastructure integration",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="glass rounded-xl p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Ready Section */}
      <section className="py-20 px-6 bg-card/50">
        <div className="container mx-auto text-center">
          <div className="glass rounded-2xl p-12 max-w-4xl mx-auto border-primary/20">
            <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-6">Future-Ready Architecture</h2>
            <p className="text-lg text-muted-foreground mb-8">
              "NoiseSense is built using a modular, hardware-agnostic architecture.
              Current monitoring uses browser-based sound capture and simulation.
              The same platform can be directly connected to IoT noise sensors, smart poles, or city infrastructure."
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm">IoT Sensors</div>
              <div className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm">Smart Poles</div>
              <div className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm">City Infrastructure</div>
              <div className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm">Cloud Integration</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Monitor Noise?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Start monitoring noise levels in your area. No hardware required.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary text-lg px-12 py-6">
              <Mic className="w-6 h-6 mr-2" />
              Start Monitoring Now
              <ArrowRight className="w-6 h-6 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2024 NoiseSense. Smart Noise Monitoring Platform.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
