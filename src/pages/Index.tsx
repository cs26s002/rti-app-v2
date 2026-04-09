import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RTIDraftWizard from "@/components/RTIDraftWizard";

import AuthorityDirectory from "@/components/AuthorityDirectory";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "home" && (
        <HeroSection
          onGetStarted={() => setActiveTab("draft")}
          onViewDashboard={() => setActiveTab("directory")}
        />
      )}
      {activeTab === "draft" && <RTIDraftWizard />}
      
      {activeTab === "directory" && <AuthorityDirectory />}

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-10">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="font-display font-semibold text-foreground mb-1">RTIForge</p>
          <p>RTI/FOI Request Generator Platform — Building Transparency Through Guided Right to Information Applications</p>
          <p className="mt-2">
            Research: Applying Software Testing Concepts to Measure Government Transparency
            · ISO/IEC 25010 Quality Model · RTI Act 2005
          </p>
          <p className="mt-2 text-xs">
            References: rtionline.gov.in · Alaveteli (mysociety.org) · Singh & Karn 2012 · Accountability India 2023
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
