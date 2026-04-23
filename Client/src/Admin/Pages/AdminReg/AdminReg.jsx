import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AdminReg.module.css";

const API = "http://localhost:5000/adminreg";

const AdminReg = () => {
  const [adminList, setAdminList] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", pass: "" });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setAdminList(res.data.data || []);
    } catch (err) {
      console.error("Failed to load admins", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const resetForm = () => {
    setForm({ name: "", email: "", pass: "" });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, pass } = form;

    if (!name.trim() || !email.trim() || !pass.trim()) {
      return alert("All fields are required");
    }

    try {
      const payload = {
        adminname: name.trim(),
        adminemail: email.trim(),
        adminpass: pass.trim(),
      };

      if (editId) {
        await axios.put(`${API}/${editId}`, payload);
        alert("Admin updated successfully");
      } else {
        await axios.post(API, payload);
        alert("New admin registered");
      }

      resetForm();
      loadAdmins();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (a) => {
    setEditId(a._id);
    setForm({ name: a.adminname, email: a.adminemail, pass: a.adminpass });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to revoke this admin's access?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      loadAdmins();
      if (editId === id) resetForm();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>System Administration</h2>
        <p>Manage administrative credentials and system access levels.</p>
      </header>

      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit} className={styles.adminForm}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="e.g. Aswanth G Pillai"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Access Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.pass}
              onChange={(e) => setForm({ ...form, pass: e.target.value })}
            />
          </div>
          <div className={styles.actions}>
            <button type="submit" className={styles.submitBtn}>
              {editId ? "Update Permissions" : "Register Admin"}
            </button>
            {editId && (
              <button type="button" className={styles.cancelBtn} onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className={styles.listSection}>
        <h3>Active Administrators</h3>
        <div className={styles.tableCard}>
          <table className={styles.adminTable}>
            <thead>
              <tr>
                <th>Administrator</th>
                <th>Email</th>
                <th>Password</th>
                <th className={styles.textRight}>Management</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="4" className={styles.loading}>Synchronizing...</td></tr>
              ) : adminList.length > 0 ? (
                adminList.map((a) => (
                  <tr key={a._id}>
                    <td className={styles.adminName}>{a.adminname}</td>
                    <td>{a.adminemail}</td>
                    <td className={styles.passCode}>{a.adminpass}</td>
                    <td className={styles.rowActions}>
                      <button className={styles.editBtn} onClick={() => handleEdit(a)}>Edit</button>
                      <button className={styles.deleteBtn} onClick={() => handleDelete(a._id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" className={styles.empty}>No administrative records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReg;