import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./VerifyUser.module.css";

const API = "http://localhost:5000";

const VerifyUser = () => {
  const eid = sessionStorage.getItem("eid");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    if (!eid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/users/${eid}`);
      setUsers(res.data.data || []);
    } catch {
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const updateStatus = async (userId, status) => {
    const action = status === 1 ? "approve" : "reject";
    if (!window.confirm(`Are you sure you want to ${action} this voter?`)) return;

    try {
      await axios.put(`${API}/agent/verify-user/${userId}`, { status });
      loadUsers();
    } catch {
      alert("Update failed");
    }
  };

  if (!eid) return <div className={styles.msg}>Please login to access this portal.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h3>Voter Verification Queue</h3>
          <p>Review and authorize voter registration requests for your jurisdiction.</p>
        </div>
        <div className={styles.stats}>
          Total Requests: <strong>{users.length}</strong>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.userTable}>
          <thead>
            <tr>
              <th>Voter Details</th>
              <th>Document Proof</th> {/* Added Header */}
              <th>Jurisdiction (District/Ward)</th>
              <th>Status</th>
              <th className={styles.centerText}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className={styles.userRow}>
                <td>
                  <div className={styles.voterInfo}>
                    <span className={styles.voterName}>{u.username}</span>
                    <span className={styles.voterId}>{u.uservoterid}</span>
                  </div>
                </td>

                {/* --- NEW COLUMN FOR PROOF --- */}
                <td>
                  <div className={styles.proofLinks}>
                    {/* Notice we removed /uploads/ because u.userproof likely already has it */}
                    <a
                      href={`${API}${u.userproof}`}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.viewLink}
                    >
                      📄 View ID Proof
                    </a>
                    <br />
                     <a href={`${API}${u.userphoto}`} 
                      target="_blank"
                      rel="noreferrer"
                      className={styles.viewLink}
                    >
                      🖼️ View Photo
                    </a>
                  </div>
                </td>
                {/* ---------------------------- */}

                <td>
                  <div className={styles.jurisdiction}>
                    <small>{u.wardid?.sectionsubid?.districtid?.districtname}</small>
                    <span>{u.wardid?.sectionsubid?.sectionid?.sectionname} — <strong>Ward {u.wardid?.wardname}</strong></span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.statusBadge} ${u.userstatus === 0 ? styles.pending :
                      u.userstatus === 1 ? styles.accepted : styles.rejected
                    }`}>
                    {u.userstatus === 0 ? "Pending Review" : u.userstatus === 1 ? "Verified" : "Rejected"}
                  </span>
                </td>
                <td className={styles.actions}>
                  {u.userstatus === 0 ? (
                    <div className={styles.btnGroup}>
                      <button className={styles.approveBtn} onClick={() => updateStatus(u._id, 1)}>
                        Verify
                      </button>
                      <button className={styles.rejectBtn} onClick={() => updateStatus(u._id, 2)}>
                        Decline
                      </button>
                    </div>
                  ) : (
                    <span className={styles.completedText}>Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && users.length === 0 && (
          <div className={styles.emptyState}>
            <p>No pending verification requests found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyUser;