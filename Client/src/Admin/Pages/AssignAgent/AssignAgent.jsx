import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AssignAgent.module.css";

const API = "http://localhost:5000";

export default function AssignAgent() {
  const [districtList, setDistrictList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionsubList, setSectionsubList] = useState([]);
  const [wardList, setWardList] = useState([]);
  const [electionList, setElectionList] = useState([]);
  const [agentList, setAgentList] = useState([]);
  const [list, setList] = useState([]);

  const [districtId, setDistrictId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [sectionsubId, setSectionsubId] = useState("");
  const [wardId, setWardId] = useState("");
  const [electionid, setElectionid] = useState("");
  const [agentid, setAgentid] = useState("");

  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(false);

  const loadBaseData = async () => {
    try {
      const [dist, sect, elec, agnt, assign] = await Promise.all([
        axios.get(`${API}/district`),
        axios.get(`${API}/sectionports`),
        axios.get(`${API}/election`),
        axios.get(`${API}/electionagent`),
        axios.get(`${API}/assignagent`),
      ]);
      setDistrictList(dist.data.data || []);
      setSectionList(sect.data.data || []);
      setElectionList(elec.data.data || []);
      setAgentList(agnt.data.data || []);
      setList(assign.data.data || []);
    } catch (err) {
      console.error("Initialization failed", err);
    }
  };

  useEffect(() => { loadBaseData(); }, []);

  useEffect(() => {
    if (districtId && sectionId) {
      axios.get(`${API}/sectionsubs`, { params: { districtId, sectionId } })
        .then(r => setSectionsubList(r.data.data || []));
    } else {
      setSectionsubList([]);
    }
  }, [districtId, sectionId]);

  useEffect(() => {
    if (sectionsubId) {
      axios.get(`${API}/ward`, { params: { sectionsubId } })
        .then(r => setWardList(r.data.data || []));
    } else {
      setWardList([]);
    }
  }, [sectionsubId]);

  const reset = () => {
    setEditId("");
    setElectionid("");
    setAgentid("");
    setDistrictId("");
    setSectionId("");
    setSectionsubId("");
    setWardId("");
  };

  const save = async (e) => {
    e.preventDefault();
    if (!electionid || !agentid || !wardId) return alert("All fields are mandatory");

    try {
      setLoading(true);
      const payload = { electionid, agentid, wardid: wardId };
      if (editId) {
        await axios.put(`${API}/assignagent/${editId}`, payload);
      } else {
        await axios.post(`${API}/assignagent`, payload);
      }
      reset();
      loadBaseData();
    } catch (err) {
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (x) => {
    setEditId(x._id);
    setElectionid(x.electionid?._id || x.electionid || "");
    setAgentid(x.agentid?._id || x.agentid || "");
    
    const w = x.wardid;
    setDistrictId(w?.sectionsubid?.districtid?._id || "");
    setSectionId(w?.sectionsubid?.sectionid?._id || "");
    // Note: Cascading selects will populate via useEffects
    setTimeout(() => {
        setSectionsubId(w?.sectionsubid?._id || "");
        setTimeout(() => setWardId(w?._id || ""), 100);
    }, 100);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Deployment & Assignments</h2>
        <p>Connect authorized agents to specific wards for upcoming elections.</p>
      </header>

      <form className={styles.assignmentForm} onSubmit={save}>
        <div className={styles.formSection}>
          <div className={styles.inputGroup}>
            <label>Target Election</label>
            <select value={electionid} onChange={(e) => setElectionid(e.target.value)}>
              <option value="">Select Election Event</option>
              {electionList.map(el => <option key={el._id} value={el._id}>{el.electiondetails}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Select Agent</label>
            <select value={agentid} onChange={(e) => setAgentid(e.target.value)}>
              <option value="">Select Field Agent</option>
              {agentList.map(a => <option key={a._id} value={a._id}>{a.agentname}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.locationGrid}>
          <div className={styles.inputGroup}>
            <label>District</label>
            <select value={districtId} onChange={(e) => setDistrictId(e.target.value)}>
              <option value="">District</option>
              {districtList.map(d => <option key={d._id} value={d._id}>{d.districtname}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Section Port</label>
            <select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
              <option value="">Section</option>
              {sectionList.map(s => <option key={s._id} value={s._id}>{s.sectionname}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Sub Port</label>
            <select value={sectionsubId} onChange={(e) => setSectionsubId(e.target.value)} disabled={!sectionsubList.length}>
              <option value="">Sub Port</option>
              {sectionsubList.map(ss => <option key={ss._id} value={ss._id}>{ss.sectionsubname}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Assigned Ward</label>
            <select value={wardId} onChange={(e) => setWardId(e.target.value)} disabled={!wardList.length}>
              <option value="">Ward</option>
              {wardList.map(w => <option key={w._id} value={w._id}>{w.wardname}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryBtn} disabled={loading}>
            {editId ? "Update Assignment" : "Confirm Assignment"}
          </button>
          <button type="button" className={styles.secondaryBtn} onClick={reset}>Reset</button>
        </div>
      </form>

      <div className={styles.tableCard}>
        <table className={styles.assignTable}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Election</th>
              <th>Agent</th>
              <th>Ward Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((x) => (
              <tr key={x._id}>
                <td>{x.assignagentdate?.slice(0, 10) || "Today"}</td>
                <td className={styles.strongText}>{x.electionid?.electiondetails}</td>
                <td>{x.agentid?.agentname}</td>
                <td>
                  <div className={styles.locationInfo}>
                    <span>{x.wardid?.wardname}</span>
                    <small>{x.wardid?.sectionsubid?.sectionsubname}</small>
                  </div>
                </td>
                <td>
                  <button className={styles.editIcon} onClick={() => startEdit(x)}>Edit</button>
                  <button className={styles.deleteIcon} onClick={() => {if(window.confirm("Remove?")) axios.delete(`${API}/assignagent/${x._id}`).then(loadBaseData)}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}