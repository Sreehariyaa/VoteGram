import React, { useState } from "react";
import axios from "axios";
import styles from './ChangePassword.module.css';

const API = "http://localhost:5000";

const ChangePassword = () => {
  const eid = sessionStorage.getItem("eid");

  const [oldpass, setOldpass] = useState("");
  const [newpass, setNewpass] = useState("");
  const [confirmpass, setConfirmpass] = useState("");
  const [loading, setLoading] = useState(false);

  const changePassword = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!eid) return alert("Please login");
    if (!oldpass.trim()) return alert("Enter old password");
    if (!newpass.trim()) return alert("Enter new password");
    if (newpass !== confirmpass) return alert("Passwords do not match");

    try {
      setLoading(true);

      const res = await axios.put(`${API}/electionagent/changepassword/${eid}`, {
        oldpass: oldpass.trim(),
        newpass: newpass.trim(),
      });

      alert(res.data.message || "Password updated successfully");

      setOldpass("");
      setNewpass("");
      setConfirmpass("");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!eid) return <div className={styles.centered}>Authentication Required</div>;

  return (
    <div className={styles.pageContainer}>
      <div className={styles.formCard}>
        <div className={styles.header}>
          <h3>Security Settings</h3>
          <p>Update your account password to stay secure.</p>
        </div>

        <form onSubmit={changePassword} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={oldpass}
              onChange={(e) => setOldpass(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>New Password</label>
            <input
              type="password"
              placeholder="Min. 8 characters"
              value={newpass}
              onChange={(e) => setNewpass(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm your secret"
              value={confirmpass}
              onChange={(e) => setConfirmpass(e.target.value)}
              className={styles.input}
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? (
              <span className={styles.loader}>Updating...</span>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;