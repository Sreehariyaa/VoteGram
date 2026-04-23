import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  FiUserCheck, FiFileText, FiAward, FiActivity, 
  FiClock, FiTrendingUp, FiArrowRight 
} from "react-icons/fi";
import styles from "./AgentDash.module.css";

const API = "http://localhost:5000";

const AgentDash = () => {
  const eid = sessionStorage.getItem("eid");
  const [stats, setStats] = useState({
    verifiedVoters: 0,
    pendingNominations: 0,
    declaredWinners: 0,
    totalApplications: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgentData = async () => {
      if (!eid) return;
      try {
        setLoading(true);
        const [votersRes, candidatesRes, winnersRes] = await Promise.all([
          axios.get(`${API}/agent/users/${eid}`),
          axios.get(`${API}/agent/candidates/${eid}`),
          axios.get(`${API}/agent/winners/${eid}`)
        ]);

        const verifiedCount = (votersRes.data.data || []).filter(u => u.userstatus === 1).length;
        const pendingCount = (candidatesRes.data.data || []).filter(c => c.candidatestatus === 0).length;

        setStats({
          verifiedVoters: verifiedCount,
          pendingNominations: pendingCount,
          declaredWinners: winnersRes.data.data?.length || 0,
          totalApplications: candidatesRes.data.data?.length || 0
        });
      } catch (err) {
        console.error("Dashboard Sync Failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAgentData();
  }, [eid]);

  if (!eid) return <div className={styles.centered}>Authentication Required</div>;

  return (
    <div className={styles.dashContainer}>
      {/* Top Banner Area */}
      <header className={styles.dashHeader}>
        <div className={styles.welcomeInfo}>
          <h1>Agent Operations Hub</h1>
          <p>Jurisdiction Control & Election Oversight Panel</p>
        </div>
        <div className={styles.liveIndicator}>
          <span className={styles.pulse}></span> System Active
        </div>
      </header>

      {/* Modern Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={`${styles.iconCircle} ${styles.saffron}`}>
            <FiUserCheck />
          </div>
          <div className={styles.statText}>
            <h3>{stats.verifiedVoters}</h3>
            <p>Verified Voters</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.iconCircle} ${styles.blue}`}>
            <FiFileText />
          </div>
          <div className={styles.statText}>
            <h3>{stats.pendingNominations}</h3>
            <p>Pending Reviews</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.iconCircle} ${styles.green}`}>
            <FiAward />
          </div>
          <div className={styles.statText}>
            <h3>{stats.declaredWinners}</h3>
            <p>Results Declared</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.iconCircle} ${styles.purple}`}>
            <FiActivity />
          </div>
          <div className={styles.statText}>
            <h3>{stats.totalApplications}</h3>
            <p>Total Nominations</p>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className={styles.mainGrid}>
        {/* Quick Actions Card */}
        <section className={styles.actionCard}>
          <h3>Quick Management</h3>
          <div className={styles.actionLinks}>
            <button className={styles.actionBtn}>
              <FiUserCheck /> Verify New Voter <FiArrowRight />
            </button>
            <button className={styles.actionBtn}>
              <FiFileText /> Review Nominations <FiArrowRight />
            </button>
            <button className={styles.actionBtn}>
              <FiTrendingUp /> View Live Count <FiArrowRight />
            </button>
          </div>
        </section>

        {/* System Logs / Timeline */}
        <section className={styles.logsCard}>
          <h3>Jurisdiction Status</h3>
          <div className={styles.logItem}>
            <FiClock className={styles.logIcon} />
            <div>
              <strong>Database Synced</strong>
              <small>Latest voter data updated 5m ago</small>
            </div>
          </div>
          <div className={styles.logItem}>
            <FiClock className={styles.logIcon} />
            <div>
              <strong>Result Processing</strong>
              <small>Pending ward counts scheduled for 6:00 PM</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AgentDash;