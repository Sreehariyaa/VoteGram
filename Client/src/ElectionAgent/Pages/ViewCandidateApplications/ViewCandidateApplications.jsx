import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from './ViewCandidateApplications.module.css';

const API = "http://localhost:5000";

const ViewCandidateApplications = () => {
  const eid = sessionStorage.getItem("eid");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!eid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/candidates/${eid}`);
      setList(res.data.data || []);
    } catch (err) {
      alert("Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const formatDate = (val) => {
    if (!val) return "-";
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? "-" : d.toISOString().slice(0, 10);
  };

  const updateStatus = async (candidateId, status) => {
    const action = status === 1 ? "Approve" : "Reject";
    if (!window.confirm(`Are you sure you want to ${action} this candidate?`)) return;

    try {
      await axios.put(`${API}/agent/candidate-status/${candidateId}`, { status });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  if (!eid) return <div className={styles.centered}>Please login to access applications.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h3>Candidate Nomination Review</h3>
          <p>Verify candidate eligibility, symbols, and official documentation.</p>
        </div>
        {loading && <div className={styles.loader}>Syncing Data...</div>}
      </div>

      <div className={styles.tableCard}>
        <table className={styles.appTable}>
          <thead>
            <tr>
              <th>Candidate & Voter ID</th>
              <th>Election Details</th>
              <th>Constituency / Ward</th>
              <th>Nomination Symbol</th>
              <th>Status</th>
              <th>Documentation</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {list.map((c) => (
              <tr key={c._id} className={styles.row}>
                {/* Candidate Info */}
                <td>
                  <div className={styles.voterBox}>
                    <span className={styles.name}>{c.userid?.username}</span>
                    <small className={styles.subText}>{c.userid?.useremail}</small>
                    <code className={styles.voterId}>{c.userid?.uservoterid}</code>
                  </div>
                </td>

                {/* Election Info */}
                <td>
                  <div className={styles.electionBox}>
                    <span className={styles.bold}>{c.electionid?.electiondetails}</span>
                    <span className={styles.dateTag}>Date: {formatDate(c.electionid?.electionfordate)}</span>
                  </div>
                </td>

                {/* Location Info */}
                <td>
                  <div className={styles.locationBox}>
                    <small>{c.wardid?.sectionsubid?.districtid?.districtname}</small>
                    <span>Ward: <strong>{c.wardid?.wardname}</strong></span>
                    <small className={styles.subText}>{c.wardid?.sectionsubid?.sectionsubname}</small>
                  </div>
                </td>

                {/* Symbol Info */}
                <td>
                  <div className={styles.symbolBox}>
                    <span className={styles.signName}>{c.candidate_signname}</span>
                    {c.candidate_sign && (
                      <a href={`${API}${c.candidate_sign}`} target="_blank" rel="noreferrer" className={styles.viewLink}>
                        View Image
                      </a>
                    )}
                  </div>
                </td>

                {/* Status */}
                <td>
                  <span className={`${styles.statusBadge} ${styles[`status${c.candidatestatus}`]}`}>
                    {c.candidatestatus === 0 ? "Pending" : 
                     c.candidatestatus === 1 ? "Accepted" : 
                     c.candidatestatus === 2 ? "Rejected" : "Paid"}
                  </span>
                </td>

                {/* Proof */}
                <td>
                  {c.userid?.userproof ? (
                    <a href={`${API}${c.userid.userproof}`} target="_blank" rel="noreferrer" className={styles.proofBtn}>
                      Verify Proof
                    </a>
                  ) : "-"}
                </td>

                {/* Actions */}
                <td>
                  {c.candidatestatus === 0 ? (
                    <div className={styles.actionBtns}>
                      <button className={styles.approveBtn} onClick={() => updateStatus(c._id, 1)}>✔</button>
                      <button className={styles.rejectBtn} onClick={() => updateStatus(c._id, 2)}>✖</button>
                    </div>
                  ) : (
                    <span className={styles.lockIcon}>Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && list.length === 0 && (
          <div className={styles.empty}>No nomination applications found.</div>
        )}
      </div>
    </div>
  );
};

export default ViewCandidateApplications;