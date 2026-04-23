import React from 'react';
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.container}>
      {/* Hero Section with Background Splash */}
      <header className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>🇮🇳 The Future of Indian Democracy</span>
            <h1 className={styles.mainTitle}>
              Your Voice, <br /><span className={styles.highlight}>Your Power.</span>
            </h1>
            <p className={styles.heroDesc}>
              Experience the next generation of voting. Secure, transparent, and 
              powered by blockchain—built for the billion dreams of India.
            </p>
            <div className={styles.heroActions}>
              <button className={styles.btnPrimary}>Cast Your Vote</button>
              <button className={styles.btnOutline}>Learn the Tech</button>
            </div>
          </div>
        </div>
      </header>

      {/* Motivational Info Section */}
      <section className={styles.missionSection}>
        <div className={styles.missionGrid}>
          <div className={styles.imageBlock}>
             <img 
               src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=1000" 
               alt="National Emblem" 
               className={styles.missionImg} 
             />
          </div>
          <div className={styles.textBlock}>
            <h2 className={styles.sectionTitle}>Satyameva Jayate</h2>
            <p className={styles.quote}>"Democracy is not just a form of government; it is primarily a mode of associated living."</p>
            <div className={styles.featureList}>
              <div className={styles.featureItem}>
                <span className={styles.icon}>🛡️</span>
                <div>
                  <h4>Immutable Security</h4>
                  <p>Blockchain ensures your vote cannot be altered or deleted.</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.icon}>📱</span>
                <div>
                  <h4>Last-Mile Access</h4>
                  <p>Vote from the comfort of your home or a local panchayat center.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className={styles.statsBar}>
        <div className={styles.statBox}>
          <h3>900M+</h3>
          <p>Verified Citizens</p>
        </div>
        <div className={styles.statBox}>
          <h3>0.0s</h3>
          <p>Latency</p>
        </div>
        <div className={styles.statBox}>
          <h3>AES-256</h3>
          <p>Encryption Standard</p>
        </div>
      </section>
    </div>
  );
};

export default Home;