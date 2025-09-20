import React from 'react';
import styles from './ToolsSection.module.css';
import { IoAnalytics, IoCodeSlash, IoLogoChrome, IoGrid, IoDocumentText, IoServer, IoExtensionPuzzle, IoDocuments, IoSearch, IoShuffle, IoBuild, IoCloudDownload, IoCode, IoRocket, IoPeople } from 'react-icons/io5';

const toolsData = {
  "productName": "Advanced ASO Tools",
  "tagline": "Tools to help your app grow — ASO, CRO, localization, tracking and more",
  "updatedAt": "2025-09-16",
  "tools": [
    {
      "id": "app-intelligence",
      "title": "App Intelligence",
      "slug": "app-intelligence",
      "category": "App Intelligence",
      "description": "Increase organic search visibility to improve retention and revenue. ROI is maximised when ASO strategies use the most relevant high-traffic keywords.",
      "tags": ["ASO", "analytics", "keywords"],
      "cta": "Explore App Intelligence",
      "icon": <IoAnalytics />
    },
    {
      "id": "sdks",
      "title": "SDKs",
      "slug": "sdks",
      "category": "Integration",
      "description": "Conversion rate optimization (CRO) on your app's display page can be used to drive maximum views.",
      "tags": ["integration", "CRO", "sdk"],
      "cta": "Get SDKs",
      "icon": <IoCodeSlash />
    },
    {
      "id": "chrome-addons",
      "title": "Chrome Add Ons",
      "slug": "chrome-addons",
      "category": "Browser Tools",
      "description": "Leverage strategies like link building to improve visibility on search engines.",
      "tags": ["chrome", "link-building", "seo"],
      "cta": "Install Chrome Add-On",
      "icon": <IoLogoChrome />
    },
    {
      "id": "sheets-addons",
      "title": "Sheet Ad Ons",
      "slug": "sheets-addons",
      "category": "Office Integrations",
      "description": "Optimize visual assets to convert app page visitors to installs.",
      "tags": ["sheets", "assets", "conversion"],
      "cta": "Connect Sheets",
      "icon": <IoGrid />
    },
    {
      "id": "docs-addons",
      "title": "Doc Add Ons",
      "slug": "docs-addons",
      "category": "Office Integrations",
      "description": "We don't just translate — we localize keywords to ensure your app can reach a global audience.",
      "recommendedLanguages": ["Arabic", "French", "German", "Japanese", "Korean", "Mandarin", "Portuguese", "Spanish"],
      "tags": ["localization", "translation", "docs"],
      "cta": "Install Doc Add-On",
      "icon": <IoDocumentText />
    },
    {
      "id": "bigquery-connector",
      "title": "BigQuery Connector",
      "slug": "bigquery-connector",
      "category": "Data Connectors",
      "description": "Get Playstore data using our DataStudio/BigQuery connector. Request an invite to start syncing analytics.",
      "tags": ["bigquery", "data", "analytics"],
      "cta": "Request Invite",
      "icon": <IoServer />
    },
    {
      "id": "data-studio-connector",
      "title": "Data Studio Connector",
      "slug": "data-studio-connector",
      "category": "Data Connectors",
      "description": "Connect Playstore data to Google Data Studio for dashboards and reporting.",
      "tags": ["datastudio", "dashboards", "reporting"],
      "cta": "Request Connector",
      "icon": <IoExtensionPuzzle />
    },
    {
      "id": "content-assist-writer",
      "title": "Content Assist",
      "slug": "content-assist-writer",
      "category": "Content",
      "description": "Write ASO and SEO-optimised content using guided prompts and templates.",
      "tags": ["content", "copywriting", "seo"],
      "cta": "Open Content Assist",
      "icon": <IoDocuments />
    },
    {
      "id": "keyword-density-monitor",
      "title": "Keyword Density Monitor",
      "slug": "keyword-density-monitor",
      "category": "Keyword Tools",
      "description": "Check density of keywords in competitors' descriptions and adapt them for your app.",
      "tags": ["keywords", "competitor-analysis", "seo"],
      "cta": "Run Scan",
      "icon": <IoSearch />
    },
    {
      "id": "keyword-shuffle-tool",
      "title": "Keyword Shuffle Tool",
      "slug": "keyword-shuffle-tool",
      "category": "Keyword Tools",
      "description": "Merge and combine keywords to find new long-tail keyword opportunities.",
      "tags": ["keyword-research", "long-tail"],
      "cta": "Generate Keywords",
      "icon": <IoShuffle />
    },
    {
      "id": "json-to-html-converter",
      "title": "JSON to HTML converter",
      "slug": "json-to-html-converter",
      "category": "Utilities",
      "description": "Comprehensive JSON to HTML solution — making data interchange effortless and seamless.",
      "tags": ["json", "converter", "utilities"],
      "cta": "Convert JSON",
      "icon": <IoBuild />
    },
    {
      "id": "bulk-ios-keyword-tracker",
      "title": "Bulk iOS Keyword tracker",
      "slug": "bulk-ios-keyword-tracker",
      "category": "Tracking",
      "description": "Track and analyze keywords in bulk for your iOS app with precise reporting.",
      "tags": ["ios", "tracker", "keywords"],
      "cta": "Start Tracking",
      "icon": <IoCloudDownload />
    },
    {
      "id": "keyword-generator",
      "title": "Keyword Generator Tool",
      "slug": "keyword-generator-tool",
      "category": "Keyword Tools",
      "description": "Generate winning keywords to fuel your content strategy and ASO.",
      "tags": ["generator", "seo", "keywords"],
      "cta": "Generate Now",
      "icon": <IoCode />
    },
    {
      "id": "search-and-rank-tracker",
      "title": "Search and Rank Tracker",
      "slug": "search-and-rank-tracker",
      "category": "Tracking",
      "description": "Discover in-depth SEO insights and track ranking performance to outshine competitors.",
      "tags": ["rank-tracking", "seo", "competitors"],
      "cta": "Track Rankings",
      "icon": <IoRocket />
    },
    {
      "id": "about-us",
      "title": "About the Team",
      "slug": "about-us",
      "category": "Company",
      "description": "A team of experienced digital marketers specializing in ASO with decades of combined experience.",
      "tags": ["company", "team", "aso"],
      "cta": "Learn More",
      "icon": <IoPeople />
    }
  ]
};

const ToolsSection = () => {
  return (
    <div className={styles.servicesContainer}>
      <h2 className={styles.heading}>
        {toolsData.productName}
      </h2>
      <div className={styles.cardGrid}>
        {toolsData.tools.map((tool, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{tool.icon}</div>
            <h3 className={styles.title}>{tool.title}</h3>
            <p className={styles.description}>{tool.description}</p>
            <a href={`/tools/${tool.slug}`} className={styles.readMore}>{tool.cta} →</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolsSection;
