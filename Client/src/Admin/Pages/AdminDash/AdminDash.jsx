import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiUsers, FiMapPin, FiCheckCircle, FiAlertCircle,
  FiPlusSquare, FiPieChart, FiSettings, FiLogOut
} from "react-icons/fi";
import styles from "./AdminDash.module.css";
import { useNavigate } from "react-router";

const API = "http://localhost:5000";

const AdminDash = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    districts: 0,
    agents: 0,
    elections: 0,
    wards: 0
  });

  // Mock data loading - Replace with your actual API aggregate endpoints
 useEffect(() => {
  const fetchStats = async () => {
    try {
      const [dist, agnt, elec] = await Promise.all([
        axios.get(`${API}/district`),
        axios.get(`${API}/electionagent`),
        axios.get(`${API}/election`)
      ]);

      const elections = elec.data.data || [];

      // 🔥 Calculate pending elections
      const pendingCount = elections.filter(
        (e) => e.status !== "completed" // change based on your DB field
      ).length;

      setStats({
        districts: dist.data.data?.length || 0,
        agents: agnt.data.data?.length || 0,
        elections: elections.length,
        wards: 0,
        pending: pendingCount   // ✅ add this
      });

    } catch (err) {
      console.error("Dashboard stats failed", err);
    }
  };

  fetchStats();
}, []);

  return (
    <div className={styles.dashboardContainer}>


      {/* Main Content Area */}
      <main className={styles.mainContent}>
        <header className={styles.topHeader}>
          <div className={styles.welcomeText}>
            <h1>Control Panel</h1>
            <p>Welcome back, Chief Election Officer</p>
          </div>
          <div className={styles.statusBadge}>
            <span className={styles.pulse}></span> System Online
          </div>
        </header>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={`${styles.iconBg} ${styles.saffron}`}>
              <FiMapPin />
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.districts}</h3>
              <p>Active Districts</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.iconBg} ${styles.blue}`}>
              <FiUsers />
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.agents}</h3>
              <p>On-field Agents</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.iconBg} ${styles.green}`}>
              <FiCheckCircle />
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.elections}</h3>
              <p>Total Elections</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.iconBg} ${styles.red}`}>
              <FiAlertCircle />
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.pending}</h3>
              <p>Pending Results</p>
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <section className={styles.actionSection}>
          <h2 className={styles.sectionTitle}>Management Hub</h2>
          <div className={styles.actionGrid}>
            <div className={styles.actionItem}
            onClick={() => navigate("/admin/election")}
              style={{ cursor: "pointer" }}
            >
              <FiPlusSquare className={styles.actionIcon} />
              <h4>New Election</h4>
              <p>Schedule a new voting event</p>
            </div>
            <div className={styles.actionItem}
            onClick={() => navigate("/admin/electionagents")}
              style={{ cursor: "pointer" }}
            >

              <FiUsers className={styles.actionIcon} />
              <h4>Register Agent</h4>
              <p>Onboard new polling officers</p>
            </div>
            <div
              className={styles.actionItem}
              onClick={() => navigate("/admin/sectionsubports")}
              style={{ cursor: "pointer" }}
            >
              <FiMapPin className={styles.actionIcon} />
              <h4>Add Sub-Port</h4>
              <p>Expand regional hierarchy</p>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDash;