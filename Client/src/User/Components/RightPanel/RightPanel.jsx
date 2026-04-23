import React from "react";
import style from "./RightPanel.module.css";

const RightPanel = () => {
  return (
    <div className={style.rightPanel}>
      <h3 className={style.panelTitle}>Live Updates</h3>

      <div className={style.feedContainer}>
        {/* Election Details Card */}
        <div className={style.card}>
          <div className={style.cardHeader}>
            <h4>🗳 Election Details</h4>
            <span className={style.livePulse}></span>
          </div>
          <div className={style.cardBody}>
            <p><strong>Date:</strong> 25 March 2026</p>
            <p><strong>Ward:</strong> 12</p>
            <p><strong>District:</strong> Ernakulam</p>
          </div>
        </div>

        {/* Trending Topics Card */}
        <div className={style.card}>
          <h4>🔥 Trending Topics</h4>
          <div className={style.tagCloud}>
            <span className={style.tag}>#Development</span>
            <span className={style.tag}>#YouthPower</span>
            <span className={style.tag}>#CleanWard</span>
            <span className={style.tag}>#GreenKochi</span>
          </div>
        </div>

        {/* Important Notice Card */}
        <div className={`${style.card} ${style.noticeCard}`}>
          <h4>📢 Important Notice</h4>
          <div className={style.noticeItem}>
            <p>Voting starts at <strong>7:00 AM</strong></p>
          </div>
          <div className={style.noticeItem}>
            <p>Carry your <strong>Voter ID</strong> proof.</p>
          </div>
        </div>

        {/* Footer info */}
        <div className={style.footerInfo}>
          <p>© 2026 Votegram Election Commission</p>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;