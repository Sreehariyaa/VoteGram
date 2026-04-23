import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Myprofile.module.css";
import { Link } from 'react-router-dom';




const API = "http://localhost:5000";

const Myprofile = () => {
  const [user, setUser] = useState(null);
  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    if (!uid) return;
    const loadUser = async () => {
      try {
        const res = await axios.get(`${API}/user/${uid}`);
        setUser(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    loadUser();
  }, [uid]);

  if (!uid) return <div className={styles.centered}>Please login to view profile.</div>;
  if (!user) return <div className={styles.centered}>Tabulating profile data...</div>;

  const getStatusClass = (status) => {
    if (status === 1) return styles.statusAccepted;
    if (status === 2) return styles.statusRejected;
    return styles.statusPending;
  };

  const statusLabel = user.userstatus === 1 ? "Verified Voter" : user.userstatus === 2 ? "Rejected" : "Verification Pending";

  return (
    <div className={styles.container}>
      {/* Profile Header Card */}
      <div className={styles.headerCard}>
        <div className={styles.profileMain}>
          <div className={styles.avatarWrapper}>
            <img
              src={user.userphoto ? `${API}${user.userphoto}` : "/default-user.png"}
              alt="Profile"
              className={styles.profileImg}
            />
            <div className={`${styles.statusBadge} ${getStatusClass(user.userstatus)}`}>
              {statusLabel}
            </div>
          </div>
          <div className={styles.nameSection}>
            <h2>{user.username}</h2>
            <p>{user.useremail}</p>
          </div>
        </div>
        <div className={styles.actionArea}>
  {/* Added Edit Profile Button */}
  <Link to="/user/editprofile" className={styles.editBtn}>
    ✏️ Edit Profile
  </Link>

  {user.userproof && (
    <a href={`${API}${user.userproof}`} target="_blank" rel="noreferrer" className={styles.proofBtn}>
      📄 View Document Proof
    </a>
  )}
</div>
      </div>

      {/* Information Grid */}
      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <h3>Identity Details</h3>
          <div className={styles.dataRow}>
            <label>Voter ID</label>
            <span>{user.uservoterid}</span>
          </div>
          <div className={styles.dataRow}>
            <label>Gender</label>
            <span>{user.usergender}</span>
          </div>
          <div className={styles.dataRow}>
            <label>Primary Address</label>
            <span>{user.useraddress}</span>
          </div>
        </div>

        <div className={styles.infoCard}>
          <h3>Constituency Details</h3>
          <div className={styles.dataRow}>
            <label>District</label>
            <span>{user.wardid?.sectionsubid?.districtid?.districtname || "N/A"}</span>
          </div>
          <div className={styles.dataRow}>
            <label>Section</label>
            <span>{user.wardid?.sectionsubid?.sectionid?.sectionname || "N/A"}</span>
          </div>
          <div className={styles.dataRow}>
            <label>Sub-Section</label>
            <span>{user.wardid?.sectionsubid?.sectionsubname || "N/A"}</span>
          </div>
          <div className={styles.dataRow}>
            <label>Ward</label>
            <span className={styles.highlightText}>{user.wardid?.wardname || "N/A"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Myprofile;