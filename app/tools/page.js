import React from "react";
import ToolsSection from "../Components/ToolsSection";
import ToolsHero from "./ToolsHero";
import ClientBox from "../Components/ClientBox";
import ScrollAnimation from "../Components/ScrollAnimation";
import CallToAction from "../Components/CallToAction";
const ToolsPage = () => {
  return (
    <div>
      <ScrollAnimation>
        <ToolsHero />
      </ScrollAnimation>
      <ScrollAnimation>
        <ClientBox />
      </ScrollAnimation>
      <ScrollAnimation>
        <ToolsSection />
      </ScrollAnimation>
      <ScrollAnimation>
        <CallToAction />
      </ScrollAnimation>
    </div>
  );
};

export default ToolsPage;
