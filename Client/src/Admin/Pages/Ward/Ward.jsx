import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Ward.module.css";

const API_DISTRICT = "http://localhost:5000/district";
const API_SECTION = "http://localhost:5000/sectionports";
const API_SECTIONSUBS = "http://localhost:5000/sectionsubs";
const API_WARD = "http://localhost:5000/ward";

const Ward = () => {
  const [districtList, setDistrictList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionsubList, setSectionsubList] = useState([]);
  const [wardList, setWardList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [districtId, setDistrictId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [sectionsubId, setSectionsubId] = useState("");
  const [wardName, setWardName] = useState("");

  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");

  const loadInitialData = async () => {
    try {
      const [dist, sect, wards] = await Promise.all([
        axios.get(API_DISTRICT),
        axios.get(API_SECTION),
        axios.get(API_WARD)
      ]);
      setDistrictList(dist.data.data || []);
      setSectionList(sect.data.data || []);
      setWardList(wards.data.data || []);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  // Cascading Logic: Load SubPorts based on selection
  useEffect(() => {
    const loadFilteredSubs = async () => {
      if (!districtId || !sectionId) {
        setSectionsubList([]);
        return;
      }
      try {
        const res = await axios.get(API_SECTIONSUBS, {
          params: { districtId, sectionId },
        });
        setSectionsubList(res.data.data || []);
      } catch (err) {
        console.error("Filter error:", err);
      }
    };
    loadFilteredSubs();
  }, [districtId, sectionId]);

  const resetForm = () => {
    setDistrictId("");
    setSectionId("");
    setSectionsubId("");
    setWardName("");
    setEditId("");
    setEditName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sectionsubId) return alert("Please select a Sub Port");
    
    const finalName = editId ? editName.trim() : wardName.trim();
    if (!finalName) return alert("Ward name is required");

    try {
      if (editId) {
        await axios.put(`${API_WARD}/${editId}`, {
          wardname: finalName,
          sectionsubid: sectionsubId,
        });
      } else {
        await axios.post(API_WARD, {
          name: finalName,
          sectionsubId: sectionsubId,
        });
      }
      resetForm();
      loadInitialData();
    } catch (err) {
      alert("Submission failed");
    }
  };

  const handleEdit = (row) => {
    setEditId(row._id);
    setEditName(row.wardname || "");
    setSectionsubId(row.sectionsubid?._id || row.sectionsubid);
    setDistrictId(row.sectionsubid?.districtid?._id || row.sectionsubid?.districtid || "");
    setSectionId(row.sectionsubid?.sectionid?._id || row.sectionsubid?.sectionid || "");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Ward Administration</h2>
        <p>Manage the smallest electoral units within sub-ports.</p>
      </header>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.inputBox}>
              <label>District</label>
              <select value={districtId} onChange={(e) => setDistrictId(e.target.value)}>
                <option value="">Select District</option>
                {districtList.map(d => <option key={d._id} value={d._id}>{d.districtname}</option>)}
              </select>
            </div>

            <div className={styles.inputBox}>
              <label>Section Port</label>
              <select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                <option value="">Select Section</option>
                {sectionList.map(s => <option key={s._id} value={s._id}>{s.sectionname}</option>)}
              </select>
            </div>

            <div className={styles.inputBox}>
              <label>Sub Port</label>
              <select 
                value={sectionsubId} 
                onChange={(e) => setSectionsubId(e.target.value)}
                disabled={!sectionsubList.length}
              >
                <option value="">{sectionsubList.length ? "Select Sub Port" : "No Sub Ports available"}</option>
                {sectionsubList.map(ss => <option key={ss._id} value={ss._id}>{ss.sectionsubname}</option>)}
              </select>
            </div>

            <div className={styles.inputBox}>
              <label>Ward Name</label>
              <input
                type="text"
                placeholder="e.g. Ward 05"
                value={editId ? editName : wardName}
                onChange={(e) => editId ? setEditName(e.target.value) : setWardName(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.actionRow}>
            <button type="submit" className={styles.saveBtn}>
              {editId ? "Update Ward" : "Register Ward"}
            </button>
            {editId && <button type="button" className={styles.cancelBtn} onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.modernTable}>
          <thead>
            <tr>
              <th>Parent Sub-Port</th>
              <th>Ward Name</th>
              <th className={styles.textRight}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {wardList.map((row) => (
              <tr key={row._id}>
                <td>
                   <div className={styles.parentInfo}>
                      <span className={styles.subName}>{row.sectionsubid?.sectionsubname || "N/A"}</span>
                      <small className={styles.subPath}>
                        {row.sectionsubid?.districtid?.districtname} • {row.sectionsubid?.sectionid?.sectionname}
                      </small>
                   </div>
                </td>
                <td className={styles.boldText}>{row.wardname}</td>
                <td className={styles.actions}>
                  <button className={styles.editBtn} onClick={() => handleEdit(row)}>Edit</button>
                  <button className={styles.deleteBtn} onClick={() => {
                    if(window.confirm("Delete Ward?")) axios.delete(`${API_WARD}/${row._id}`).then(loadInitialData);
                  }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Ward;