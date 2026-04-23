import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./SectionSub.module.css";

const API_DISTRICT = "http://localhost:5000/district";
const API_SECTION = "http://localhost:5000/sectionports";
const API_SUB = "http://localhost:5000/sectionsubports";
const API_LIST = "http://localhost:5000/sectionsubs";

const SectionSub = () => {
  const [districtList, setDistrictList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionsubList, setSectionsubList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [districtId, setDistrictId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [sectionsubName, setSectionsubName] = useState("");

  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const [dist, sect, subs] = await Promise.all([
        axios.get(API_DISTRICT),
        axios.get(API_SECTION),
        axios.get(API_LIST)
      ]);
      setDistrictList(dist.data.data || []);
      setSectionList(sect.data.data || []);
      setSectionsubList(subs.data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setDistrictId("");
    setSectionId("");
    setSectionsubName("");
    setEditId("");
    setEditName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!districtId || !sectionId) return alert("Please select both District and Section");
    
    const finalName = editId ? editName.trim() : sectionsubName.trim();
    if (!finalName) return alert("Please enter a Sub Port name");

    try {
      if (editId) {
        await axios.put(`${API_LIST}/${editId}`, {
          sectionsubname: finalName,
          districtid: districtId,
          sectionid: sectionId,
        });
      } else {
        await axios.post(API_SUB, {
          name: finalName,
          districtId,
          sectionId,
        });
      }
      resetForm();
      loadData();
    } catch (err) {
      alert("Submission failed. Please check your data.");
    }
  };

  const handleEdit = (row) => {
    setEditId(row._id);
    setEditName(row.sectionsubname || "");
    setDistrictId(row.districtid?._id || row.districtid);
    setSectionId(row.sectionid?._id || row.sectionid);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this Sub Port?")) return;
    try {
      await axios.delete(`${API_LIST}/${id}`);
      loadData();
    } catch (err) {
      alert("Delete failed.");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Sub Port Management</h2>
        <p>Define specific sub-regions within major section ports.</p>
      </header>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.gridForm}>
          <div className={styles.inputBox}>
            <label>District</label>
            <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} required>
              <option value="">Choose District...</option>
              {districtList.map((d) => (
                <option key={d._id} value={d._id}>{d.districtname}</option>
              ))}
            </select>
          </div>

          <div className={styles.inputBox}>
            <label>Section Port</label>
            <select value={sectionId} onChange={(e) => setSectionId(e.target.value)} required>
              <option value="">Choose Section...</option>
              {sectionList.map((s) => (
                <option key={s._id} value={s._id}>{s.sectionname}</option>
              ))}
            </select>
          </div>

          <div className={styles.inputBox}>
            <label>Sub Port Name</label>
            <input
              type="text"
              placeholder="e.g. Ward-B Subzone"
              value={editId ? editName : sectionsubName}
              onChange={(e) => (editId ? setEditName(e.target.value) : setSectionsubName(e.target.value))}
              required
            />
          </div>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.saveBtn}>
              {editId ? "Update Sub Port" : "Save Sub Port"}
            </button>
            {editId && <button type="button" className={styles.cancelBtn} onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>District</th>
              <th>Section</th>
              <th>Sub Port Name</th>
              <th className={styles.textRight}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className={styles.status}>Loading records...</td></tr>
            ) : sectionsubList.map((row) => (
              <tr key={row._id}>
                <td><span className={styles.tag}>{row.districtid?.districtname || "N/A"}</span></td>
                <td>{row.sectionid?.sectionname || "N/A"}</td>
                <td className={styles.boldText}>{row.sectionsubname}</td>
                <td className={styles.actions}>
                  <button className={styles.editBtn} onClick={() => handleEdit(row)}>Edit</button>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(row._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SectionSub;