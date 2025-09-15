import React from "react";
import styles from "./Services.module.css";
import { IoAnalytics, IoCodeSlash, IoLogoChrome, IoGrid, IoDocumentText, IoServer } from "react-icons/io5";

// const services = [
//   {
//     title: "App Intelligence",
//     description:
//       "Increase organic search visibility to improve retention and revenue. ROI is maximised when ASO strategies are in place to use the most relevant keywords with high traffic.",
//     icon: <IoAnalytics />,
//   },
//   {
//     title: "SDKs",
//     description:
//       "Conversion rate optimization (CRO) on your app's display page can be used to your advantage to drive maximum views.",
//     icon: <IoCodeSlash />,
//   },
//   {
//     title: "Chrome Add-Ons",
//     description:
//       "Leverage strategies like link building, in order to improve your visibility on search engines.",
//     icon: <IoLogoChrome />,
//   },
//   {
//     title: "Sheets Add-Ons",
//     description:
//       "Optimize visual assets to convert app page visitors to installs.",
//     icon: <IoGrid />,
//   },
//   {
//     title: "Doc Add-Ons",
//     description:
//       "We don't just translate, we localize your keywords to ensure your app can reach a global audience. Recommended languages: Arabic, French, German, Japanese, Korean, Mandarin, Portuguese and Spanish.",
//     icon: <IoDocumentText />,
//   },
//   {
//     title: "BigQuery Connector",
//     description:
//       "We are a team of experienced digital marketers who strive to be on the cutting edge of digital growth. Even though we specialize in ASO, our team has decades of combined experience in ASO.",
//     icon: <IoServer />,
//   },
// ];
const services = [
  {
    title: "App Intelligence",
    description:
      "Boost organic visibility with proven ASO strategies. Drive installs, engagement, and retention by targeting high-traffic keywords. Achieve measurable growth, strong ROI, and long-term app success.",
    icon: <IoAnalytics />,
  },
  {
    title: "SDKs",
    description:
      "Enhance conversion rates through optimized app pages. Gain visibility, installs, and retention with better user trust. Drive consistent global growth, measurable success, and long-lasting digital performance.",
    icon: <IoCodeSlash />,
  },
  {
    title: "Chrome Add-Ons",
    description:
      "Use SEO strategies like link building to grow visibility, ranking, and installs. Expand presence, boost audience trust, and maintain sustainable digital results with effective, consistent growth methods.",
    icon: <IoLogoChrome />,
  },
  {
    title: "Sheets Add-Ons",
    description:
      "Transform visitors into users with optimized assets. Increase branding, awareness, credibility, and installs. Maintain strong engagement, steady growth, and consistent performance with proven marketing strategies.",
    icon: <IoGrid />,
  },
  {
    title: "Doc Add-Ons",
    description:
      "Expand global reach through localized keywords in multiple languages. Increase installs, visibility, credibility, and audience presence worldwide. Deliver lasting growth with proven multilingual optimization techniques.",
    icon: <IoDocumentText />,
  },
  {
    title: "BigQuery Connector",
    description:
      "Empower digital growth with ASO expertise and innovation. Improve installs, visibility, engagement, and credibility through advanced strategies. Achieve measurable results, higher retention, and sustained success.",
    icon: <IoServer />,
  },
];


const Services = () => {
  return (
    <div className={styles.servicesContainer}>
      <h2 className={styles.heading}>
        Advanced Services to Help Your Business Grow
      </h2>
      <div className={styles.cardGrid}>
        {services.map((service, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{service.icon}</div>
            <h3 className={styles.title}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
            <a href="#" className={styles.readMore}>Read More →</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;