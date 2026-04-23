import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AcceptedAgent.module.css"

const API = "http://localhost:5000";

const AcceptedAgent = () => {
  const eid = sessionStorage.getItem("eid");
  const [agent, setagents] = useState([]);

  const loadAgent = async () => {
    if (!eid) return;

    try {
      // ✅ reuse same API, just filter status=1 in frontend
      const res = await axios.get(`${API}/agent/users/${eid}`);
      const all = res.data.data || [];
      const accepted = all.filter((u) => u.userstatus === 1);
      setagents(accepted);
    } catch (err) {
      alert("Failed to load agents");
    }
  };

  useEffect(() => {
    loadAgent();
  }, []);

  if (!eid) return <div>Please login</div>;

  return (
    <div style={{ padding: 20 }}>
      <h3>Accepted Users (Assigned Wards)</h3>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>District</th>
            <th>Section</th>
            <th>SectionSub</th>
            <th>Ward</th>
          </tr>
        </thead>

        
  <tbody>
          {agents.map((a) => (
            <tr key={a._id}>
              <td>{a.agentname}</td>
              <td>{a.agentemail}</td>
              <td>{a.wardid?.sectionsubid?.districtid?.districtname}</td>
              <td>{a.wardid?.sectionsubid?.sectionid?.sectionname}</td>
              <td>{a.wardid?.wardname}</td>
              </tr>
          ))}
          {agents.length === 0 ? (
            <tr>
              <td colSpan="6">No accepted agents</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};

export default AcceptedAgent;