import React from 'react';
import styles from './BlogPosts.module.css';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Link from 'next/link';

const blogPosts = [
  {
    title: "Guide to Create Google Play Store Screenshots Sizes 2025",
    description: "Google play store screenshot size Guidelines are significant for creating awesome screenshots. Read on to learn more about screenshot sizes.",
    date: "October 16, 2022",
    link: "#",
  },
  {
    title: "Top Google Searches | Most Popular Searches on Google 2025",
    description: "Check out the most popular searches on Google in 2025, including trending websites, celebrities, and search queries dominating India and the world",
    date: "February 28, 2025",
    link: "#",
  },
  {
    title: "From Beginner to Pro: Email Marketing Comprehensive Guide",
    description: "Let’s understand email marketing basics, its different types, and how you can use it to your advantage.",
    date: "April 26, 2024",
    link: "#",
  },
  {
    title: "Mastering the Fundamentals of SEO: A Comprehensive Guide",
    description: "In this guide to SEO for beginners, let’s dive deeper into learning all about SEO basics.",
    date: "April 25, 2024",
    link: "#",
  },
  {
    title: "Unlock the Potential of ChatGPT: Guide to Crafting Effective Prompts",
    description: "The key here is to write meaningful prompts to make the most out of this AI tool.",
    date: "April 25, 2024",
    link: "#",
  },
  {
    title: "Best Cosmetics Shopping Apps | Online Makeup Shopping Apps 2025",
    description: "Best Cosmetics Shopping Apps experience with top cosmetics apps. Explore a wide range of brands, unbeatable prices, and convenient doorstep delivery. Shop now and elevate your Online Makeup Shopping Apps!",
    date: "June 8, 2023",
    link: "#",
  },
  {
    title: "Top 9 Best Short Video Apps India | Best Video Editing Apps 2025",
    description: "Best short video apps that empower creativity and entertainment. Unleash your talent, create captivating videos, and explore trending content. With user-friendly interfaces, vast music libraries, and a range of best video editing apps.",
    date: "June 5, 2023",
    link: "#",
  },
  {
    title: "8 Best Online Astrology Apps | Best Online Horoscope App",
    description: "8 Best online astrology apps for accurate predictions, personalized horoscopes, compatibility matching, and insightful guidance. Explore the mystical realm of astrology and unlock the secrets of your future with these top-rated apps.",
    date: "June 5, 2023",
    link: "#",
  },
  {
    title: "9 Best Online Shopping Apps India | Top Online Shopping Apps 2023",
    description: "Discover the best online shopping apps that offer a seamless shopping experience. From fashion to electronics, explore a wide range of products, enjoy exclusive deals, and convenient payment options. Shop with ease and convenience right from your mobile device.",
    date: "June 5, 2023",
    link: "#",
  },
  {
    title: "Best Business News Apps for Stock Market and Financial News",
    description: "Stay informed and up-to-date with the best business news app. Get real-time updates, expert analysis, and insights into the world of business, finance, and markets.",
    date: "June 3, 2023",
    link: "#",
  },
  {
    title: "12 Best Personal Loan Apps in India With Lowest Interest Rate",
    description: "Discover the best personal loan apps in India that offer convenient and quick access to funds for your financial needs. Apply easily today!",
    date: "June 3, 2023",
    link: "#",
  },
  {
    title: "9 Best Payment Apps Online in India | Online UPI Payment Apps List 2023",
    description: "Looking for the best payment apps in India? Here are some top options: Google Pay, PhonePe, Paytm, BHIM, and PayZapp. These apps offer secure and convenient ways to make online payments, transfer money, and pay bills. Choose the one that suits your needs and enjoy hassle-free transactions.",
    date: "June 3, 2023",
    link: "#",
  },
  {
    title: "Most Searched Keywords on YouTube 2025",
    description: "Discover the most popular searched topics and keywords on YouTube in 2025. Stay up-to-date with the latest trends and insights into what people are searching for on the platform.",
    date: "June 1, 2023",
    link: "#",
  },
  {
    title: "Google SERP Rank Tracker | Free Google SERP Checker Tool",
    description: "Track your website's Google rankings effortlessly with our powerful SERP Rank checker. Stay ahead of the competition and boost your SEO performance. #GoogleSERP #RankTracker",
    date: "June 1, 2023",
    link: "#",
  },
  {
    title: "Bing SERP Tracker | Bing Ranking Checker Tool",
    description: "Are you in need of a dependable and no-cost tool for tracking your Bing keyword rankings? Look no further than the Bing SERP Tracker tool! This tool, available as a Google Sheets Extension, is the perfect solution for individuals seeking to stay updated on their Bing search engine ranking.",
    date: "May 31, 2023",
    link: "#",
  },
  {
    title: "Boost Your App's Visibility: Effective ASO Techniques and Strategies",
    description: "App Store Optimization techniques and strategies to boost your app's visibility, increase installs, and improve performance. Enhance app title, keywords, visuals, ratings",
    date: "May 17, 2023",
    link: "#",
  },
  {
    title: "Free Google Auto Suggest Keyword Tool",
    description: "Keyword Auto Suggest Tool by Nextlabs. Get free access.",
    date: "April 22, 2023",
    link: "#",
  },
  {
    title: "Free Keyword App Rank Checker - Android & iOS Rankings",
    description: "A free App Rank Checker and keyword tracking tool for Android & iOS that offers 100 keywords with no restrictions, making app optimization simple and affordable.",
    date: "March 26, 2023",
    link: "#",
  },
  {
    title: "Top 10 Best Forex Cards in India for Safe and Convenient Foreign Travel",
    description: "Looking for the best forex card for your next foreign trip? Look no further! We've compiled a list of India's top 10 best forex cards, featuring cards from leading banks such as HDFC, SBI, and ICICI. These cards offer a range of benefits, including zero cross-currency charges, emergency cash assistance, and insurance coverage. Choose the best forex card for your needs and enjoy safe and convenient travel abroad.",
    date: "December 26, 2022",
    link: "#",
  },
  {
    title: "Top Insurance Companies in New Zealand: PD Insurance, State Insurance, and AMI Insurance",
    description: "Looking for the best insurance companies in New Zealand? Our comprehensive list features top insurers PD Insurance, State Insurance, and AMI Insurance. Compare their health, life, car, and home insurance options to find the right fit for your needs. Get protected with the best insurance companies in New Zealand today!",
    date: "December 12, 2022",
    link: "#",
  },
  {
    title: "Best Rummy Apps in India in 2025 – Comparison & Rankings",
    description: "Explore India’s top-rated rummy apps—compare features, bonuses, ratings & downloads to choose the one that fits your skill level and real-money needs.Explore India’s top-rated rummy apps—compare features, bonuses, ratings & downloads to choose the one that fits your skill level and real-money needs.",
    date: "December 6, 2022",
    link: "#",
  },
  {
    title: "A New Approach To Choose Keywords For SEO & ASO",
    description: "Before crafting a piece for your landing page, marketers perform keyword research. Here's how to do that both for SEO and ASO.",
    date: "October 27, 2022",
    link: "#",
  },
  {
    title: "Best Tips to Improve App Store Ranking in 2025 (ASO Guide)",
    description: "Know our top tips on how to increase your app ranking in the google play store. Read on to learn more before crafting your ASO strategy.",
    date: "October 20, 2022",
    link: "#",
  },
  {
    title: "The Significance of Ad Networks for Mobile App Monetization.",
    description: "Ad networks for mobile app monetization are an excellent platform that helps you earn more revenue. Read on to know how they work.",
    date: "October 20, 2022",
    link: "#",
  },
  {
    title: "Know Everything About the Google Play Store Updates in 2022.",
    description: "Google Play Screenshots must be within the resolution range Google prescribes. Know more about how to design compelling screenshots within that.",
    date: "October 19, 2022",
    link: "#",
  },
  {
    title: "Ultimate Tips for a Successful App Store Optimization.",
    description: "Implement our top techniques on App Store optimization to yield more revenue from your app. Read on to learn more about how to craft one ASO strategy",
    date: "October 17, 2022",
    link: "#",
  },
  {
    title: "Best Practices to Choose the Right Keyword Difficulty.",
    description: "Choose the right Keyword difficulty to rank better on the app store result page. Read on to know our best tips on how to choose relevant keywords with the right difficulty level.",
    date: "October 17, 2022",
    link: "#",
  },
  {
    title: "Best Tips to Increase App Conversion Rate",
    description: "Increasing the conversion rate is the goal for all ASO strategies. Craft an impeccable ASO strategy with our guide to increase your conversion rate and yield more.",
    date: "October 13, 2022",
    link: "#",
  },
  {
    title: "App Store Screenshot Size Guidelines for 2025",
    description: "Appropriate iOS app screenshot sizes are important to improve your conversion rates. To Know more about screenshot sizes, Read this.",
    date: "October 12, 2022",
    link: "#",
  },
  {
    title: "How accurately can you forecast your impressions?",
    description: "Accurate forecasting of impressions is an important building block of an ASO strategy. Here's how to accurately measure impression.",
    date: "October 3, 2022",
    link: "#",
  },
  {
    title: "Guide for creating extraordinary App Icons",
    description: "Tips to create Best app icon",
    date: "August 17, 2022",
    link: "#",
  },
];

const BlogPosts = () => {
  return (
    <section className={styles.blogPostsContainer}>
      <Container>
        <Row>
          {blogPosts.map((post, index) => (
            <Col md={6} lg={4} className="mb-4" key={index}>
              <div className={styles.blogCard}>
                <h3 className={styles.blogTitle}>{post.title}</h3>
                <p className={styles.blogDescription}>{post.description}</p>
                <p className={styles.blogDate}>{post.date}</p>
                <Link href={post.link} className={styles.readMoreButton}>Read More</Link>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default BlogPosts;