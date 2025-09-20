import React from "react";
import AboutHero from "./AboutHero";
import MissionVision from "./MissionVision";
import CoreValues from "./CoreValues";
import MetricsSection from "./MetricsSection";
import TeamIntro from "./TeamIntro";
import OurTeam from "./OurTeam";
import CompanyHistory from "./CompanyHistory";
import ScrollAnimation from "../Components/ScrollAnimation";
const AboutUsPage = () => {
  return (
    <div>
      <ScrollAnimation>
        <AboutHero />
      </ScrollAnimation>
      <ScrollAnimation>
      <MissionVision />
      </ScrollAnimation>
      <ScrollAnimation>
      <CoreValues />
      </ScrollAnimation>
      <ScrollAnimation>
      <MetricsSection />
      </ScrollAnimation>
      <ScrollAnimation>
      <TeamIntro />
      </ScrollAnimation>
      <ScrollAnimation>
      <OurTeam />
      </ScrollAnimation>
      <CompanyHistory />
    </div>
  );
};

export default AboutUsPage;
