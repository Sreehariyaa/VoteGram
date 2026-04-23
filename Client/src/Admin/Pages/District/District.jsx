import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./District.module.css";

const API = "http://localhost:5000/district";

const District = () => {
  const [districtname, setDistrictname] = useState("");
  const [districts, setDistricts] = useState([]);
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadDistricts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setDistricts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDistricts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nameToSave = editId ? editName : districtname;
    if (!nameToSave.trim()) return alert("Please enter a district name");

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, { districtname: editName });
        setEditId("");
        setEditName("");
      } else {
        await axios.post(API, { districtname: districtname });
        setDistrictname("");
      }
      loadDistricts();
    } catch (err) {
      alert("Action failed. Check console for details.");
    }
  };

  const handleEdit = (d) => {
    setEditId(d._id);
    setEditName(d.districtname);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this district?")) {
      try {
        await axios.delete(`${API}/${id}`);
        loadDistricts();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h2>Districts</h2>
          <p>Manage geographic regions for election grouping.</p>
        </div>
      </header>

      {/* Input Card */}
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>{editId ? "Edit District" : "Add New District"}</label>
            <div className={styles.inputWrapper}>
              <input
                type="text"
                placeholder="e.g., Ernakulam"
                value={editId ? editName : districtname}
                onChange={(e) => editId ? setEditName(e.target.value) : setDistrictname(e.target.value)}
              />
              <button type="submit" className={styles.saveBtn}>
                {editId ? "Update" : "Save District"}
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

      {/* Data Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>#</th>
              <th>District Name</th>
              <th className={styles.textRight}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="3" className={styles.centerText}>Loading districts...</td></tr>
            ) : districts.length > 0 ? (
              districts.map((d, index) => (
                <tr key={d._id}>
                  <td className={styles.indexCol}>{index + 1}</td>
                  <td className={styles.nameCol}>{d.districtname}</td>
                  <td className={styles.actionCol}>
                    <button className={styles.editBtn} onClick={() => handleEdit(d)}>Edit</button>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(d._id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" className={styles.centerText}>No districts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default District;