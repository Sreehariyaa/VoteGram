import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Winners.module.css";

const API = "http://localhost:5000";

const Winners = () => {
  const uid = sessionStorage.getItem("uid");
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadWinners = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/user/winner/${uid}`);
      setWinners(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uid) loadWinners();
  }, [uid]);

  if (!uid) return <div className={styles.centered}>Please login to view results</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.trophyIcon}>🏆</div>
        <h2>Election Results</h2>
        <p>Official winners and final vote counts for your region.</p>
      </header>

      {loading ? (
        <div className={styles.loader}>Calculating final tallies...</div>
      ) : winners.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>⏳</div>
          <h3>Results Pending</h3>
          <p>The counting process is still underway. Please check back later.</p>
        </div>
      ) : (
        <div className={styles.winnerGrid}>
          {winners.map((w, i) => (
            <div key={i} className={styles.winnerCard}>
              <div className={styles.cardHeader}>
                <span className={styles.rankBadge}>
                  {i === 0 ? "🏆 Winner" : `#${i + 1} Runner Up`}
                </span>
                <span className={styles.voteCount}>{w.totalVotes} Votes</span>
              </div>

              <div className={styles.candidateProfile}>
                <img
                  src={w._id?.userid?.userphoto ? `${API}${w._id.userid.userphoto}` : "/default-user.png"}
                  className={styles.winnerPhoto}
                  alt="winner"
                />
                <h3 className={styles.winnerName}>{w._id?.userid?.username || "N/A"}</h3>
              </div>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <label>Election</label>
                  <span>{w._id?.electionid?.electiondetails || "-"}</span>
                </div>
                <div className={styles.infoItem}>
                  <label>Ward</label>
                  <span>{w._id?.wardid?.wardname || "-"}</span>
                </div>
              </div>

              <div className={styles.celebrationBar} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Winners;