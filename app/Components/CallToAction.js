import styles from "./CalltoAction.module.css";
import callToActionImage from "../assets/callToAction.svg";
import Image from "next/image";

export default function CallToAction() {
  return (
    <section className={styles.container}>
      <div className={styles.iconWrapper}>
        <Image src={callToActionImage} alt="callToActionImage" />
      </div>
      <h2 className={styles.title}>
        Need help to skyrocket your <span className={styles.gradientText}>App rankings?</span>
      </h2>
      <p className={styles.subtitle}>
        Get in touch with us, and our specialists will help you scale faster with
        proven growth strategies.
      </p>
      <button className={styles.button}> Contact Us</button>
    </section>
  );
}