import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./VerifyAgent.module.css";

const API = "http://localhost:5000";

const VerifyAgent = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAgent = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/electionagent`);
      setAgents(res.data.data || []);
    } catch {
      alert("Failed to load agents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAgent();
  }, []);

  const updateStatus = async (agentId, status) => {
    const action = status === 1 ? "approve" : "reject";
    if (!window.confirm(`Are you sure you want to ${action} this agent?`)) return;

    try {
      await axios.put(`${API}/admin/verify-agent/${agentId}`, { status });
      loadAgent();
    } catch {
      alert("Update failed. Please check your connection.");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h2>Agent Verification</h2>
          <p>Review and authorize election agents for their respective districts.</p>
        </div>
        <button onClick={loadAgent} className={styles.refreshBtn}>
          Sync Data
        </button>
      </header>

      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>Agent Info</th>
              <th>District</th>
              <th>Identity Details</th>
              <th>Status</th>
              <th className={styles.textRight}>Authorization</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan="5" className={styles.loader}>Fetching agent records...</td></tr>
            ) : agents.length > 0 ? (
              agents.map((a) => (
                <tr key={a._id}>
                  <td>
                    <div className={styles.agentInfo}>
                      <span className={styles.name}>{a.agentname}</span>
                      <span className={styles.email}>{a.agentemail}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.districtBadge}>
                      {a.districtid?.districtname || "Not Assigned"}
                    </span>
                  </td>
                  <td>
                    <div className={styles.idGrid}>
                      <small>Emp: <strong>{a.agentemploymentidno}</strong></small>
                      <small>Aadhaar: <strong>{a.agentadhaarno}</strong></small>
                      <small>Voter: <strong>{a.agentvoteridno}</strong></small>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusPill} ${
                      a.agentstatus === 1 ? styles.statusAccepted : 
                      a.agentstatus === 2 ? styles.statusRejected : styles.statusPending
                    }`}>
                      {a.agentstatus === 0 ? "Pending Review" : a.agentstatus === 1 ? "Authorized" : "Rejected"}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    {a.agentstatus === 0 ? (
                      <div className={styles.btnGroup}>
                        <button className={styles.acceptBtn} onClick={() => updateStatus(a._id, 1)}>
                          Approve
                        </button>
                        <button className={styles.rejectBtn} onClick={() => updateStatus(a._id, 2)}>
                          Deny
                        </button>
                      </div>
                    ) : (
                      <span className={styles.completedText}>Decision Recorded</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="5" className={styles.noData}>No pending agent registrations found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VerifyAgent;