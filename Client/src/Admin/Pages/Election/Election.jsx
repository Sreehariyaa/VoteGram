import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Election.module.css";

const API = "http://localhost:5000/election";

const toInputDate = (value) => {
  if (!value) return "N/A";
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const Election = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ date: "", details: "" });
  const [editId, setEditId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setList(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.date || !formData.details.trim()) {
      return alert("Please fill in all election fields");
    }

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, {
          electionfordate: formData.date,
          electiondetails: formData.details.trim(),
        });
        alert("Election details updated");
      } else {
        await axios.post(API, {
          electionfordate: formData.date,
          electiondetails: formData.details.trim(),
        });
        alert("Election scheduled successfully");
      }
      setFormData({ date: "", details: "" });
      setEditId(null);
      load();
    } catch (err) {
      alert("Submission failed");
    }
  };

  const getResult = async (id) => {
    if (!window.confirm("Are you sure you want to declare the results? This action is permanent.")) return;
    try {
      await axios.put(`${API}/result/${id}`);
      alert("Election result declared!");
      load();
    } catch (err) {
      alert("Failed to declare results");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Election Schedule</h2>
        <p>Manage upcoming election dates and declare final results.</p>
      </header>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.electionForm}>
          <div className={styles.inputBox}>
            <label>Scheduled Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>
          <div className={styles.inputBox}>
            <label>Election Title/Details</label>
            <input
              type="text"
              placeholder="e.g. General Assembly 2026"
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            />
          </div>
          <div className={styles.buttonBox}>
            <button type="submit" className={styles.saveBtn}>
              {editId ? "Update Election" : "Schedule Election"}
            </button>
            {editId && (
              <button type="button" className={styles.cancelBtn} onClick={() => {setEditId(null); setFormData({date: "", details: ""})}}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>Created On</th>
              <th>Election Date</th>
              <th>Details</th>
              <th>Status</th>
              <th className={styles.textRight}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className={styles.statusMsg}>Updating list...</td></tr>
            ) : list.map((row) => (
              <tr key={row._id} className={row.electionstatus === 1 ? styles.rowDeclared : ""}>
                <td>{toInputDate(row.electiondate)}</td>
                <td className={styles.boldDate}>{toInputDate(row.electionfordate)}</td>
                <td>{row.electiondetails}</td>
                <td>
                  <span className={row.electionstatus === 1 ? styles.badgeSuccess : styles.badgePending}>
                    {row.electionstatus === 1 ? "Declared" : "Upcoming"}
                  </span>
                </td>
                <td className={styles.actions}>
                  <button
                    className={styles.resultBtn}
                    onClick={() => getResult(row._id)}
                    disabled={row.electionstatus === 1}
                  >
                    {row.electionstatus === 1 ? "Closed" : "Declare Result"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Election;