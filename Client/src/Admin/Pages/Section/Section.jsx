import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Section.module.css";

const API = "http://localhost:5000/sectionports";

const Section = () => {
  const [sectionName, setSectionName] = useState("");
  const [sectionList, setSectionList] = useState([]);
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadSection = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setSectionList(res.data.data || []);
    } catch (err) {
      console.error("Error loading sections:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSection();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nameToSave = editId ? editName : sectionName;
    if (!nameToSave.trim()) return alert("Section name cannot be empty");

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, { sectionname: editName });
        setEditId("");
        setEditName("");
      } else {
        await axios.post(API, { sectionname: sectionName });
        setSectionName("");
      }
      loadSection();
    } catch (err) {
      alert("Operation failed. Please try again.");
    }
  };

  const handleEdit = (section) => {
    setEditId(section._id);
    setEditName(section.sectionname);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this section port? This action cannot be undone.")) {
      try {
        await axios.delete(`${API}/${id}`);
        loadSection();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h2>Section Ports</h2>
          <p>Configure major administrative zones and port details.</p>
        </div>
      </header>

      {/* Input Card */}
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>{editId ? "Modify Section" : "Register New Section Port"}</label>
            <div className={styles.inputWrapper}>
              <input
                type="text"
                placeholder="e.g., North Zone / Port Alpha"
                value={editId ? editName : sectionName}
                onChange={(e) => editId ? setEditName(e.target.value) : setSectionName(e.target.value)}
              />
              <button type="submit" className={styles.saveBtn}>
                {editId ? "Update Port" : "Add Port"}
              </button>
              {editId && (
                <button type="button" className={styles.cancelBtn} onClick={() => { setEditId(""); setEditName(""); }}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Section Name</th>
              <th className={styles.textRight}>Management</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="3" className={styles.statusText}>Syncing ports...</td></tr>
            ) : sectionList.length > 0 ? (
              sectionList.map((s, index) => (
                <tr key={s._id}>
                  <td className={styles.indexCol}>{index + 1}</td>
                  <td className={styles.nameCol}>{s.sectionname}</td>
                  <td className={styles.actionCol}>
                    <button className={styles.editBtn} onClick={() => handleEdit(s)}>Edit</button>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(s._id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" className={styles.statusText}>No sections registered yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Section;