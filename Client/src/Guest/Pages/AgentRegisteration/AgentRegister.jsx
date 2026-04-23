import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AgentRegister.module.css";

const API = "http://localhost:5000";
const API_AGENT = `${API}/electionagent`;
const API_DISTRICT = `${API}/district`;

const emptyForm = {
  agentname: "",
  agentaddress: "",
  agentplace: "",
  agentemail: "",
  agentpass: "",
  agentvoteridno: "",
  agentemploymentidno: "",
  agentadhaarno: "",
  agentgender: "",
  districtid: "",
  agentdoj: "",
};

export default function ElectionAgent() {
  const [districtList, setDistrictList] = useState([]);
  const [list, setList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState(null);
  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors,setErrors] = useState({})

  const loadDistricts = async () => {
    const res = await axios.get(API_DISTRICT);
    setDistrictList(res.data.data || []);
  };

  const loadAgents = async () => {
    const res = await axios.get(API_AGENT);
    setList(res.data.data || []);
  };

  useEffect(() => {
    (async () => {
      try {
        await Promise.all([loadDistricts(), loadAgents()]);
      } catch (err) {
        alert("Failed to load data");
      }
    })();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(emptyForm);
    setPhoto(null);
    setEditId("");
    const file = document.getElementById("agentphoto");
    if (file) file.value = "";
  };

  const validate = () => {
  const errors = {};

  if (!form.agentname.trim()) errors.agentname = "Name is required";

  if (!form.agentemail.trim()) {
    errors.agentemail = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(form.agentemail)) {
    errors.agentemail = "Invalid email";
  }

  if (!editId) {
    if (!form.agentpass) errors.agentpass = "Password required";
    else if (form.agentpass.length < 6)
      errors.agentpass = "Password must be minimum 6 characters";
  }

  if (!form.agentemploymentidno.trim())
    errors.agentemploymentidno = "Employment ID required";

  if (!form.agentvoteridno.trim())
    errors.agentvoteridno = "Voter ID required";

  if (!form.agentadhaarno.trim()) {
    errors.agentadhaarno = "Aadhaar required";
  } else if (!/^\d{12}$/.test(form.agentadhaarno.replace(/\s/g, ""))) {
    errors.agentadhaarno = "Aadhaar must be 12 digits";
  }

  if (!form.districtid) errors.districtid = "Select district";

  if (!form.agentplace.trim()) errors.agentplace = "Place required";

  if (!form.agentdoj) errors.agentdoj = "Date required";

  if (!form.agentaddress.trim())
    errors.agentaddress = "Address required";

  if (!form.agentgender) errors.agentgender = "Select gender";

  if (!editId && !photo)
    errors.agentphoto = "Photo required";

  return errors;
};

  const save = async (e) => {
  e.preventDefault();
  if (loading) return;

  const errors = validate();

  if (Object.keys(errors).length > 0) {
    const firstError = Object.values(errors)[0];
    alert(firstError);
    return;
  }

  try {
    setLoading(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));

    if (photo) fd.append("agentphoto", photo);

    if (editId) {
      await axios.put(`${API_AGENT}/${editId}`, fd);
      alert("Agent Updated");
    } else {
      await axios.post(API_AGENT, fd);
      alert("Agent Registered Successfully");
    }

    reset();
    loadAgents();
  } catch (err) {
    alert("Save failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <h3>{editId ? "Update Agent Profile" : "Agent Commissioning"}</h3>
          <p>Official registration for Votegram Election Agents</p>
        </div>

        <form className={styles.gridForm} onSubmit={save}>
          <div className={styles.inputBox}>
            <label>Full Name</label>
            <input name="agentname" value={form.agentname} onChange={onChange} placeholder="Enter name" required />
          </div>

          <div className={styles.inputBox}>
            <label>Email Address</label>
            <input name="agentemail" type="email" value={form.agentemail} onChange={onChange} placeholder="email@example.com" required />
          </div>

          <div className={styles.inputBox}>
            <label>Password</label>
            <input name="agentpass" type="password" value={form.agentpass} onChange={onChange} placeholder="••••••••" required />
          </div>

          <div className={styles.inputBox}>
            <label>Employment ID</label>
            <input name="agentemploymentidno" value={form.agentemploymentidno} onChange={onChange} placeholder="EMP12345" required />
          </div>

          <div className={styles.inputBox}>
            <label>Voter ID No</label>
            <input name="agentvoteridno" value={form.agentvoteridno} onChange={onChange} placeholder="VOTER-ID-00" required />
          </div>

          <div className={styles.inputBox}>
            <label>Aadhaar Number</label>
            <input name="agentadhaarno" value={form.agentadhaarno} onChange={onChange} placeholder="0000 0000 0000" required />
          </div>

          <div className={styles.inputBox}>
            <label>District</label>
            <select name="districtid" value={form.districtid} onChange={onChange} required>
              <option value="">Select District</option>
              {districtList.map((d) => (
                <option key={d._id} value={d._id}>{d.districtname}</option>
              ))}
            </select>
          </div>

          <div className={styles.inputBox}>
            <label>Place</label>
            <input name="agentplace" value={form.agentplace} onChange={onChange} placeholder="City/Town" required />
          </div>

          <div className={styles.inputBox}>
            <label>Date of Joining</label>
            <input type="date" name="agentdoj" value={form.agentdoj} onChange={onChange} required />
          </div>

          <div className={styles.inputBoxFull}>
  <label className={styles.fieldLabel}>Permanent Address</label>
  <textarea 
    className={styles.fullTextArea} 
    name="agentaddress" 
    value={form.agentaddress} 
    onChange={onChange} 
    rows="4" 
    placeholder="Full residential address..." 
    required 
  />
</div>

          <div className={styles.inputBox}>
            <label>Official Photo</label>
            <input id="agentphoto" type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
            {editId && <small className={styles.hint}>Leave empty to keep existing photo</small>}
          </div>

          <div className={styles.genderBox}>
            <label>Gender</label>
            <div className={styles.radioGroup}>
              {["Male", "Female", "Other"].map((g) => (
                <label key={g} className={styles.radioLabel}>
                  <input type="radio" name="agentgender" value={g} checked={form.agentgender === g} onChange={onChange} />
                  {g}
                </label>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.saveBtn} disabled={loading}>
              {loading ? "Saving..." : editId ? "Update Agent" : "Commission Agent"}
            </button>
            <button type="button" className={styles.resetBtn} onClick={reset}>
              Reset Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}