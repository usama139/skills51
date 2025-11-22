"use client";
import { BookOpen } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>

        {/* LEFT SECTION */}
        <div className={styles.left}>
          <div className={styles.brand}>
<<<<<<< HEAD
            <BookOpen size={28} strokeWidth={2} className={styles.bookIcon} />
=======
            <BookOpen size={32} strokeWidth={1.8} className={styles.bookIcon} />
>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d
            <h2>51skills</h2>
          </div>

          <p className={styles.desc}>
<<<<<<< HEAD
            Empowering learners worldwide with cutting-edge online education and skills that matter in today's digital economy.
=======
            Empowering learners worldwide with cutting-edge online education
            and skills that matter in today’s digital economy.
>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d
          </p>

          {/* NEWSLETTER */}
          <div className={styles.newsletterBox}>
<<<<<<< HEAD
            <div className={styles.nlInput}>
              <input type="email" placeholder="Your email" />
              <button className={styles.nlBtn}>
                <IoSend size={20} />
=======
            <p className={styles.nlTitle}>Join our newsletter</p>

            <div className={styles.nlInput}>
              <input type="email" placeholder="Your email" />
              <button className={styles.nlBtn}>
                <IoSend size={22} />
>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d
              </button>
            </div>
          </div>

          {/* SOCIAL ICONS */}
          <div className={styles.social}>
            <FaFacebookF className={styles.icon} />
            <FaTwitter className={styles.icon} />
            <FaInstagram className={styles.icon} />
            <FaLinkedinIn className={styles.icon} />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className={styles.columns}>
          <div className={styles.col}>
            <h3>Explore</h3>
            <a href="#">All Courses</a>
            <a href="#">Skills Paths</a>
            <a href="#">Certifications</a>
            <a href="#">Become an Instructor</a>
            <a href="#">Free Resources</a>
          </div>

          <div className={styles.col}>
            <h3>Company</h3>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Partners</a>
            <a href="#">Blog</a>
            <a href="#">Contact Us</a>
          </div>

          <div className={styles.col}>
            <h3>Support</h3>
            <a href="#">Help Center</a>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Settings</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <div className={styles.bottom}>
=======
      <hr className={styles.line} />

      <div className={styles.bottom}>
        <p>© 2025 51skills. All rights reserved.</p>

>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d
        <div className={styles.bottomLinks}>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
