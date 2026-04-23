import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./VerifyVoting.module.css";

const API = "http://localhost:5000";

const VerifyVoting = () => {
  const agentId = sessionStorage.getItem("eid");
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadPolls = async () => {
    if (!agentId) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/polling/${agentId}`);
      setPolls(res.data.data || []);
    } catch (err) {
      alert("Failed to load polling data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolls();
  }, []);

  const formatDate = (val) => {
    if (!val) return "-";
    const d = new Date(val);
    return d.toLocaleDateString('en-GB');
  };

  const verifyVote = async (pollId) => {
    if(!window.confirm("Verify this voter's presence at the booth?")) return;
    try {
      await axios.put(`${API}/vote/verify/${pollId}`);
      loadPolls();
    } catch (err) {
      alert(err.response?.data?.message || "Verification failed");
    }
  };

  if (!agentId) return <div className={styles.centered}>Authentication Required</div>;

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <h2>Live Booth Verification</h2>
          <p>Verify voter identity as they arrive at the polling station.</p>
        </div>
        <div className={styles.statusBox}>
          Pending: <strong>{polls.filter(p => p.pollingstatus === 0).length}</strong>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.verifyTable}>
          <thead>
            <tr>
              <th>Voter Identity</th>
              <th>Election Details</th>
              <th>Constituency / Ward</th>
              <th>Current Status</th>
              <th className={styles.centerText}>Action</th>
            </tr>
          </thead>
          <tbody>
            {polls.map((p) => (
              <tr key={p._id} className={p.pollingstatus === 1 ? styles.verifiedRow : ""}>
                {/* Voter Identity */}
                <td>
                  <div className={styles.voterBox}>
                    <span className={styles.voterName}>{p.userid?.username}</span>
                    <span className={styles.voterId}>{p.userid?.uservoterid}</span>
                  </div>
                </td>

                {/* Election */}
                <td>
                  <div className={styles.electionBox}>
                    <span className={styles.electionName}>{p.candidateid?.electionid?.electiondetails}</span>
                    <span className={styles.electionDate}>{formatDate(p.candidateid?.electionid?.electionfordate)}</span>
                  </div>
                </td>

                {/* Ward */}
                <td>
                  <div className={styles.wardBox}>
                    <small>{p.userid?.wardid?.sectionsubid?.districtid?.districtname}</small>
                    <span>Ward: <strong>{p.userid?.wardid?.wardname}</strong></span>
                  </div>
                </td>

                {/* Status Badge */}
                <td>
                  <span className={`${styles.statusBadge} ${p.pollingstatus === 1 ? styles.statusVerified : styles.statusPending}`}>
                    {p.pollingstatus === 0 ? "Awaiting Arrival" : "Verified & Permitted"}
                  </span>
                </td>

                {/* Action */}
                <td className={styles.centerText}>
                  {p.pollingstatus === 0 ? (
                    <button className={styles.verifyBtn} onClick={() => verifyVote(p._id)}>
                      Approve Entry
                    </button>
                  ) : (
                    <span className={styles.successTick}>✔</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && polls.length === 0 && (
          <div className={styles.empty}>No polling records found for this booth.</div>
        )}
      </div>
    </div>
  );
};

export default VerifyVoting;