import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Winners.module.css";

const API = "http://localhost:5000";

const Winners = () => {
  const agentId = sessionStorage.getItem("eid");
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadWinners = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/winners/${agentId}`);
      setWinners(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load winners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (agentId) loadWinners();
  }, [agentId]);

  if (!agentId) return <div className={styles.centered}>Please login to view results.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h2>Final Election Results</h2>
          <p>Official declaration of winning candidates across assigned wards.</p>
        </div>
        {!loading && winners.length > 0 && (
          <button className={styles.refreshBtn} onClick={loadWinners}>↻ Refresh Results</button>
        )}
      </div>

      {loading ? (
        <div className={styles.loader}>Tabulating Votes...</div>
      ) : winners.length === 0 ? (
        <div className={styles.noResultCard}>
          <div className={styles.iconBox}>⏳</div>
          <h3>Results Awaited</h3>
          <p>The counting process is still underway. Please check back later.</p>
        </div>
      ) : (
        <div className={styles.winnerGrid}>
          {winners.map((w, i) => (
            <div key={i} className={styles.winnerCard}>
              <div className={styles.rankBadge}>#1</div>
              <div className={styles.cardContent}>
                <div className={styles.wardLabel}>Ward: {w.ward?.wardname || "N/A"}</div>
                <h3 className={styles.candidateName}>{w.user?.username || "Unknown Candidate"}</h3>
                <div className={styles.voteStats}>
                  <span className={styles.voteCount}>{w.totalVotes}</span>
                  <span className={styles.voteLabel}>Total Valid Votes</span>
                </div>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.statusTag}>Declared Winner</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Winners;