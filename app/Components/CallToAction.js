import styles from "./CalltoAction.module.css";
import callToActionImage from "../assets/callToAction.svg";
import Image from "next/image";

export default function CallToAction() {
  return (
    <section className={`${styles.container} d-flex flex-column align-items-center justify-content-center text-center p-5 rounded-4 overflow-hidden gap-3`}>
      <div className={`${styles.iconWrapper} bg-primary-subtle rounded-circle d-flex align-items-center justify-content-center border border-primary-subtle shadow mb-4`}>
        <Image src={callToActionImage} alt="callToActionImage" />
      </div>
      <h2 className={`${styles.title} fs-1 fw-bolder mb-3 lh-sm`}>
        Need help to skyrocket your <span className={styles.gradientText}>App rankings?</span>
      </h2>
      <p className={`${styles.subtitle} fs-5 mb-4`}>
        Get in touch with us, and our specialists will help you scale faster with
        proven growth strategies.
      </p>
      <button className={`${styles.button} btn btn-primary rounded-pill px-4 py-2 fw-bold d-inline-flex align-items-center gap-2 shadow`}> Contact Us</button>
    </section>
  );
}