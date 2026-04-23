import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';
import styles from "./Myprofile.module.css";

const API = "http://localhost:5000";

const Myprofile = () => {
  const eid = sessionStorage.getItem("eid");
  const [agent, setAgent] = useState(null);

  useEffect(() => {
    if (!eid) return;
    const load = async () => {
      try {
        const res = await axios.get(`${API}/electionagent/${eid}`);
        setAgent(res.data.data);
      } catch (err) {
        alert("Failed to load profile");
      }
    };
    load();
  }, [eid]);

  if (!eid) return <div className={styles.centered}>Please login to view profile</div>;
  if (!agent) return <div className={styles.centered}>Verifying Credentials...</div>;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.fullWidthCard}>
        
        {/* Banner Section - 100% Width */}
       <div className={styles.profileHeader}>
  <div className={styles.photoSection}>
    <div className={styles.photoContainer}>
      {agent.agentphoto ? (
        <img src={`${API}${agent.agentphoto}`} alt="Agent" className={styles.profileImg} />
      ) : (
        <div className={styles.imgPlaceholder}>No Photo</div>
      )}
    </div>
    <div className={styles.nameSection}>
      <h2 className={styles.agentTitle}>{agent.agentname}</h2>
      <span className={styles.badge}>Official Election Agent</span>
    </div>
  </div>

  {/* Buttons moved here together */}
  <div className={styles.headerActions}>
    <Link to="/agent/editprofile" className={styles.editBtnSmall}>
      Edit Profile
    </Link>
    <button className={styles.printBtn} onClick={() => window.print()}>
      Print Profile
    </button>
  </div>
</div>

{/* ... inside mainContent, remove the old actionArea div from the bottom of infoGrid ... */}

        {/* Info Section - 100% Width Grid */}
        <div className={styles.mainContent}>
          <h3 className={styles.sectionTitle}>Agent Credentials</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <label>Full Name</label>
              <p>{agent.agentname}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Official Email</label>
              <p>{agent.agentemail}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Jurisdiction (District)</label>
              <p>{agent.districtid?.districtname || "Not Assigned"}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Employment ID</label>
              <p className={styles.idValue}>{agent.agentemploymentidno}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Voter ID Number</label>
              <p className={styles.idValue}>{agent.agentvoteridno}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Aadhaar Number</label>
              <p>•••• •••• {agent.agentadhaarno?.slice(-4)}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Gender</label>
              <p>{agent.agentgender}</p>
            </div>
            <div className={styles.infoItem}>
              <label>Date of Joining</label>
              <p>{agent.agentdoj?.slice(0, 10)}</p>
            </div>
            <div className={`${styles.infoItem} ${styles.fullRow}`}>
              <label>Current Residential/Office Address</label>
              <p>{agent.agentaddress}, {agent.agentplace}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Myprofile;

