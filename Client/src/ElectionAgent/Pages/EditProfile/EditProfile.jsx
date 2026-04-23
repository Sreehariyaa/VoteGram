import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./EditProfile.module.css";

const API = "http://localhost:5000";

const EditProfile = () => {
  const eid = sessionStorage.getItem("eid");
  const navigate = useNavigate();

  const [agentname, setAgentname] = useState("");
  const [agentaddress, setAgentaddress] = useState("");
  const [agentplace, setAgentplace] = useState("");
  const [agentgender, setAgentgender] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!eid) return;
    const load = async () => {
      try {
        const res = await axios.get(`${API}/electionagent/${eid}`);
        const a = res.data.data;
        setAgentname(a.agentname || "");
        setAgentaddress(a.agentaddress || "");
        setAgentplace(a.agentplace || "");
        setAgentgender(a.agentgender || "");
      } catch (err) {
        alert("Failed to load profile");
      }
    };
    load();
  }, [eid]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      const fd = new FormData();
      fd.append("agentname", agentname.trim());
      fd.append("agentaddress", agentaddress.trim());
      fd.append("agentplace", agentplace.trim());
      fd.append("agentgender", agentgender);
      if (photo) fd.append("agentphoto", photo);

      const res = await axios.put(`${API}/electionagent/${eid}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message || "Profile Updated Successfully");
      navigate("/agent/myprofile"); // Redirect back after success
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!eid) return <div className={styles.centered}>Please login to continue</div>;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2 className={styles.formTitle}>Edit Official Profile</h2>
          <p className={styles.formSubtitle}>Update your agent credentials and contact information</p>
        </div>

        <form onSubmit={handleUpdate} className={styles.mainForm}>
          <div className={styles.inputGrid}>
            
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input
                type="text"
                value={agentname}
                onChange={(e) => setAgentname(e.target.value)}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Primary Location / Place</label>
              <input
                type="text"
                value={agentplace}
                onChange={(e) => setAgentplace(e.target.value)}
                placeholder="Enter place"
                required
              />
            </div>

            <div className={`${styles.inputGroup} ${styles.fullRow}`}>
              <label>Residential Address</label>
              <textarea
                rows="3"
                value={agentaddress}
                onChange={(e) => setAgentaddress(e.target.value)}
                placeholder="Enter complete address"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Gender</label>
              <div className={styles.radioGroup}>
                {["Male", "Female", "Other"].map((g) => (
                  <label key={g} className={styles.radioLabel}>
                    <input
                      type="radio"
                      value={g}
                      checked={agentgender === g}
                      onChange={(e) => setAgentgender(e.target.value)}
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Profile Photograph</label>
              <input
                type="file"
                className={styles.fileInput}
                onChange={(e) => setPhoto(e.target.files[0])}
                accept="image/*"
              />
            </div>

          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? "Processing..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;