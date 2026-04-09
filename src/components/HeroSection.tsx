import { ArrowRight, Shield, Clock, BarChart3, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onGetStarted: () => void;
  onViewDashboard: () => void;
}

const HeroSection = ({ onGetStarted, onViewDashboard }: HeroSectionProps) => {
  const features = [
    {
      icon: FileText,
      title: "Guided RTI Drafting",
      description: "Step-by-step wizard generates legally compliant RTI applications",
    },
    {
      icon: BarChart3,
      title: "SE Quality Metrics",
      description: "Measure government transparency using software engineering quality models",
    },
    {
      icon: Clock,
      title: "Response Latency Tracking",
      description: "Track and compare response times across public authorities",
    },
    {
      icon: Shield,
      title: "Act 2005 Compliance",
      description: "Automatic validation against RTI Act sections and rules",
    },
  ];

  return (
    <div className="relative">
      {/* Hero */}
      <section className="bg-hero text-primary-foreground py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary-foreground/20 rounded-full px-4 py-1.5 text-sm">
              <Shield className="w-4 h-4" />
              Applying SE Quality Metrics to Government Transparency
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              RTI as Government{" "}
              <span className="text-accent">API Testing</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Every RTI request is a citizen testing whether government is transparent.
              Generate legally compliant applications and measure response quality using
              software engineering metrics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8"
              >
                Draft RTI Request
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onViewDashboard}
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                Transparency Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Research Question Banner */}
      <section className="bg-primary/5 border-b border-border py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium text-muted-foreground">RESEARCH QUESTION</p>
          <p className="text-foreground font-display text-lg md:text-xl mt-1 max-w-3xl mx-auto">
            Can we apply software testing concepts (coverage, latency, spec conformance) to measure government transparency?
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="metric-card group hover:-translate-y-1"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SE Quality Mapping */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">
              ISO/IEC 25010 Quality Model → RTI Transparency
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Mapping software quality dimensions to government service transparency metrics
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { se: "Latency", rti: "Response Time", detail: "Days to receive RTI response (benchmark: ≤30 days per Section 7(1))", value: "23 days avg" },
              { se: "Test Coverage", rti: "Completeness", detail: "% of requested information points actually addressed", value: "70% avg" },
              { se: "Spec Conformance", rti: "Act Compliance", detail: "Adherence to RTI Act 2005 Sections 4, 7, 8, 19", value: "74% avg" },
            ].map((item, i) => (
              <div key={i} className="metric-card text-center">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">SE: {item.se}</p>
                <h3 className="font-display text-xl font-bold text-foreground mt-2">{item.rti}</h3>
                <p className="text-sm text-muted-foreground mt-2">{item.detail}</p>
                <p className="text-2xl font-display font-bold text-primary mt-4">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
