import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./EditProfile.module.css";

const API = "http://localhost:5000";

const EditProfile = () => {
  const uid = sessionStorage.getItem("uid");
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [useraddress, setUseraddress] = useState("");
  const [usergender, setUsergender] = useState("");

  const [photo, setPhoto] = useState(null);
  const [proof, setProof] = useState(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!uid) return;

    const loadUser = async () => {
      try {
        const res = await axios.get(`${API}/user/${uid}`);
        const u = res.data.data;

        setUsername(u.username || "");
        setUseraddress(u.useraddress || "");
        setUsergender(u.usergender || "");
      } catch (err) {
        alert("Failed to load profile");
      }
    };

    loadUser();
  }, [uid]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append("username", username.trim());
      fd.append("useraddress", useraddress.trim());
      fd.append("usergender", usergender);

      if (photo) fd.append("photo", photo);
      if (proof) fd.append("proof", proof);

      const res = await axios.put(`${API}/user/${uid}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message || "Profile Updated Successfully");
      navigate("/user/myprofile"); // redirect back
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!uid) return <div className={styles.centered}>Please login to continue</div>;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2 className={styles.formTitle}>Edit User Profile</h2>
          <p className={styles.formSubtitle}>
            Update your personal and verification details
          </p>
        </div>

        <form onSubmit={handleUpdate} className={styles.mainForm}>
          <div className={styles.inputGrid}>

            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter full name"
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
                      checked={usergender === g}
                      onChange={(e) => setUsergender(e.target.value)}
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={`${styles.inputGroup} ${styles.fullRow}`}>
              <label>Address</label>
              <textarea
                rows="3"
                value={useraddress}
                onChange={(e) => setUseraddress(e.target.value)}
                placeholder="Enter full address"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Profile Photo</label>
              <input
                type="file"
                className={styles.fileInput}
                onChange={(e) => setPhoto(e.target.files[0])}
                accept="image/*"
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Document Proof</label>
              <input
                type="file"
                className={styles.fileInput}
                onChange={(e) => setProof(e.target.files[0])}
              />
            </div>

          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? "Processing..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;