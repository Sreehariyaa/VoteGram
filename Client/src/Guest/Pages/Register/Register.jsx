import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import styles from "./Register.module.css";

const API = "http://localhost:5000";

const UserRegister = () => {
  const [districtList, setDistrictList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionsubList, setSectionsubList] = useState([]);
  const [wardList, setWardList] = useState([]);

  const [districtId, setDistrictId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [sectionsubId, setSectionsubId] = useState("");
  const [wardid, setWardid] = useState("");

  const [username, setUsername] = useState("");
  const [useraddress, setUseraddress] = useState("");
  const [usergender, setUsergender] = useState("");
  const [uservoterid, setUservoterid] = useState("");
  const [useremail, setUseremail] = useState("");
  const [userpass, setUserpass] = useState("");

  const [photo, setPhoto] = useState(null);
  const [proof, setProof] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const endpoints = useMemo(() => ({
    district: `${API}/district`,
    section: `${API}/sectionports`,
    sectionsub: `${API}/sectionsubs`,
    ward: `${API}/ward`,
    user: `${API}/user`,
  }), []);

  const loadDistricts = async () => {
    const res = await axios.get(endpoints.district);
    setDistrictList(res.data.data || []);
  };

  const loadSections = async () => {
    const res = await axios.get(endpoints.section);
    setSectionList(res.data.data || []);
  };

  const loadSectionSubs = async (dId, sId) => {
    if (!dId || !sId) {
      setSectionsubList([]);
      setSectionsubId("");
      return;
    }
    const res = await axios.get(endpoints.sectionsub, {
      params: { districtId: dId, sectionId: sId },
    });
    setSectionsubList(res.data.data || []);
  };

  const loadWards = async (ssId) => {
    if (!ssId) {
      setWardList([]);
      setWardid("");
      return;
    }
    const res = await axios.get(endpoints.ward, {
      params: { sectionsubId: ssId },
    });
    setWardList(res.data.data || []);
  };

  useEffect(() => {
    (async () => {
      try { await Promise.all([loadDistricts(), loadSections()]); }
      catch (err) { alert("Failed to load initial data"); }
    })();
  }, [endpoints.district, endpoints.section]);

  useEffect(() => {
    loadSectionSubs(districtId, sectionId);
  }, [districtId, sectionId]);

  useEffect(() => {
    loadWards(sectionsubId);
  }, [sectionsubId]);

  const reset = () => {
    setDistrictId(""); setSectionId(""); setSectionsubId(""); setWardid("");
    setSectionsubList([]); setWardList([]); setUsername(""); setUseraddress("");
    setUsergender(""); setUservoterid(""); setUseremail(""); setUserpass("");
    setPhoto(null); setProof(null); setErrors({});
    if (document.getElementById("photoInput")) document.getElementById("photoInput").value = "";
    if (document.getElementById("proofInput")) document.getElementById("proofInput").value = "";
  };

  // --- VALIDATION MODEL ---
  const validate = () => {
    const errors = {};

    // 1. Constituency Checks
    if (!districtId) errors.districtId = "Select District";
    if (!sectionId) errors.sectionId = "Select Section";
    if (!sectionsubId) errors.sectionsubId = "Select Sub-Section";
    if (!wardid) errors.wardid = "Select Ward";

    // 2. Name Check
    if (!username.trim()) errors.username = "Name is required";

    // 3. STRICT EMAIL VALIDATION (Forces dot and domain)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!useremail.trim()) {
      errors.useremail = "Email is required";
    } else if (!emailRegex.test(useremail)) {
      errors.useremail = "Invalid email! Must include a dot (e.g. .com, .in)";
    }

    // 4. PASSWORD LENGTH CHECK
    if (!userpass) {
      errors.userpass = "Password is required";
    } else if (userpass.length < 6) {
      errors.userpass = "Password is too short! Minimum 6 characters required";
    }

    // 5. VOTER ID CHECK
    const voterRegex = /^[A-Z]{3}[0-9]{7}$/;
    const upperVoterId = uservoterid.trim().toUpperCase();

    if (!uservoterid.trim()) {
      errors.uservoterid = "Voter ID is required";
    } else if (!voterRegex.test(upperVoterId)) {
      errors.uservoterid = "Voter ID must be 3 letters followed by 7 numbers (e.g., ABC1234567)";
    }

    // 6. OTHER CHECKS
    if (!useraddress.trim()) errors.useraddress = "Address is required";
    if (!usergender) errors.usergender = "Select gender";
    if (!photo) errors.photo = "Profile photo required";
    if (!proof) errors.proof = "Identity proof required";

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    // Apply the Agent logic: validate and alert the first error
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstError = Object.values(validationErrors)[0];
      alert(firstError);
      return;
    }

    try {
      setLoading(true);
      const fd = new FormData();
      fd.append("username", username.trim());
      fd.append("useraddress", useraddress.trim());
      fd.append("usergender", usergender);
      fd.append("uservoterid", uservoterid.trim().toUpperCase());
      fd.append("useremail", useremail.trim());
      fd.append("userpass", userpass);
      fd.append("wardid", wardid);
      fd.append("photo", photo);
      fd.append("proof", proof);

      const res = await axios.post(endpoints.user, fd);
      alert(res.data.message || "User Registered Successfully");
      reset();
    } catch (err) {
      alert(err.response?.data?.message || "Submit failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.registerPage}>
      <div className={styles.registerCard}>
        <div className={styles.header}>
          <h2>Citizen Registration</h2>
          <p>Join <span>Votegram</span> to exercise your democratic right.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <section className={styles.sectionGroup}>
            <h4>1. Constituency Details</h4>
            <div className={styles.grid}>
              <div className={styles.inputBox}>
                <label>District</label>
                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)}>
                  <option value="">Select District</option>
                  {districtList.map((d) => <option key={d._id} value={d._id}>{d.districtname}</option>)}
                </select>
              </div>
              <div className={styles.inputBox}>
                <label>Section</label>
                <select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                  <option value="">Select Section</option>
                  {sectionList.map((s) => <option key={s._id} value={s._id}>{s.sectionname}</option>)}
                </select>
              </div>
              <div className={styles.inputBox}>
                <label>Taluk / Sub-Section</label>
                <select value={sectionsubId} onChange={(e) => setSectionsubId(e.target.value)} disabled={!sectionId}>
                  <option value="">Select Sub-Section</option>
                  {sectionsubList.map((ss) => <option key={ss._id} value={ss._id}>{ss.sectionsubname}</option>)}
                </select>
              </div>
              <div className={styles.inputBox}>
                <label>Ward</label>
                <select value={wardid} onChange={(e) => setWardid(e.target.value)} disabled={!sectionsubId}>
                  <option value="">Select Ward</option>
                  {wardList.map((w) => <option key={w._id} value={w._id}>{w.wardname}</option>)}
                </select>
              </div>
            </div>
          </section>

          <section className={styles.sectionGroup}>
            <h4>2. Personal Information</h4>
            <div className={styles.grid}>
              <div className={styles.inputBox}>
                <label>Full Name</label>
                <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="As per Voter ID" />
              </div>
              <div className={styles.inputBox}>
                <label>Voter ID Number</label>
                <input value={uservoterid} onChange={(e) => setUservoterid(e.target.value)} placeholder="ABC1234567" />
              </div>
              <div className={styles.inputBox}>
                <label>Email Address</label>
                <input type="email" value={useremail} onChange={(e) => setUseremail(e.target.value)} placeholder="email@example.com" />
              </div>
              <div className={styles.inputBox}>
                <label>Password</label>
                <input type="password" value={userpass} onChange={(e) => setUserpass(e.target.value)} placeholder="Create secure password" />
              </div>
            </div>

            <div className={styles.inputBox}>
              <label>Residential Address</label>
              <textarea rows="2" value={useraddress} onChange={(e) => setUseraddress(e.target.value)} placeholder="Complete address..." />
            </div>

            <div className={styles.genderContainer}>
              <label>Gender:</label>
              <div className={styles.radioGroup}>
                {["Male", "Female", "Other"].map(g => (
                  <label key={g} className={styles.radioLabel}>
                    <input type="radio" name="gender" value={g} checked={usergender === g} onChange={(e) => setUsergender(e.target.value)} /> {g}
                  </label>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.sectionGroup}>
            <h4>3. Document Upload</h4>
            <div className={styles.grid}>
              <div className={styles.fileBox}>
                <label>Profile Photo</label>
                <input id="photoInput" type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
              </div>
              <div className={styles.fileBox}>
                <label>Identity Proof (PDF/JPG)</label>
                <input id="proofInput" type="file" onChange={(e) => setProof(e.target.files?.[0] || null)} />
              </div>
            </div>
          </section>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.primaryBtn} disabled={loading}>
              {loading ? "Processing..." : "Create Account"}
            </button>
            <button type="button" className={styles.secondaryBtn} onClick={reset} disabled={loading}>
              Reset Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegister;