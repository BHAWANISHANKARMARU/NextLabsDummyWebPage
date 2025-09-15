import styles from "./page.module.css";
import Hero from "./Components/Hero";
import ClientBox from "./Components/ClientBox";
import Services from "./Components/Services";
import MetricsSection from "./Components/MetricsSection";
import OurServicesSection from "./Components/OurServicesSection";
import CallToAction from "@/app/Components/CallToAction";
import ScrollAnimation from "./Components/ScrollAnimation";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.aurora}></div>
      <Hero />
      <ScrollAnimation>
        <ClientBox />
      </ScrollAnimation>
      <ScrollAnimation>
        <Services />
      </ScrollAnimation>
      <ScrollAnimation>
        <MetricsSection/>
      </ScrollAnimation>
      <ScrollAnimation>
        <OurServicesSection/>
      </ScrollAnimation>
      <ScrollAnimation>
        <CallToAction/>
      </ScrollAnimation>
    </main>
  );
}