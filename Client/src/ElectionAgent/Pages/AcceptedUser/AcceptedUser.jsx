import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from './AcceptedUser.module.css';

const API = "http://localhost:5000";

const AcceptedUser = () => {
  const eid = sessionStorage.getItem("eid");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    if (!eid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/users/${eid}`);
      const all = res.data.data || [];
      const accepted = all.filter((u) => u.userstatus === 1);
      setUsers(accepted);
    } catch (err) {
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (!eid) return <div className={styles.centeredMsg}>Please login to access the voter registry.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div className={styles.titleBox}>
          <h3>Verified Voter Registry</h3>
          <p>Official list of users assigned to wards under your jurisdiction.</p>
        </div>
        <div className={styles.countBadge}>
          Verified Voters: <strong>{users.length}</strong>
        </div>
      </div>

      <div className={styles.tableCard}>
        <table className={styles.voterTable}>
          <thead>
            <tr>
              <th>Voter Name</th>
              <th>Voter ID</th>
              <th>District</th>
              <th>Section / Sub-Section</th>
              <th>Ward</th>
              <th className={styles.statusCol}>Status</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} className={styles.row}>
                <td className={styles.nameCell}>{u.username}</td>
                <td className={styles.idCell}>{u.uservoterid}</td>
                <td>{u.wardid?.sectionsubid?.districtid?.districtname || "-"}</td>
                <td>
                  <div className={styles.sectionInfo}>
                    <span className={styles.mainSection}>{u.wardid?.sectionsubid?.sectionid?.sectionname || "-"}</span>
                    <span className={styles.subSection}>{u.wardid?.sectionsubid?.sectionsubname || "-"}</span>
                  </div>
                </td>
                <td className={styles.wardCell}>Ward {u.wardid?.wardname || "-"}</td>
                <td className={styles.statusCol}>
                  <span className={styles.verifiedBadge}>● Verified</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && users.length === 0 && (
          <div className={styles.noData}>
            <p>No verified voters found in your jurisdiction.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcceptedUser;