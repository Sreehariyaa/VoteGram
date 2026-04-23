import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Complaint.module.css";

const API = "http://localhost:5000";

const Complaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const uid = sessionStorage.getItem("uid");

  const loadComplaints = async () => {
    try {
      if (!uid) return;
      const res = await axios.get(`${API}/complaint/${uid}`);
      setComplaints(res.data.data || []);
    } catch (err) {
      console.error("Error fetching complaints", err);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(`${API}/complaint`, {
        complainttitle: title,
        complaintcontent: content,
        userid: uid,
      });
      alert(res.data.message);
      setTitle("");
      setContent("");
      loadComplaints();
    } catch (err) {
      console.error("Error submitting complaint", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    try {
      await axios.delete(`${API}/complaint/${id}`);
      loadComplaints();
    } catch (err) {
      console.error("Error deleting complaint", err);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.mainTitle}>Grievance Redressal</h1>
      <p className={styles.subtitle}>Report issues and track their status in real-time.</p>

      <div className={styles.wrapper}>
        {/* FORM */}
        <div className={styles.formSection}>
          <h2>New Complaint</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Subject / Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
            />
            <textarea
              placeholder="Detailed Description"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={styles.textarea}
            ></textarea>
            <button className={styles.submitBtn}>Submit Complaint</button>
          </form>
        </div>

        {/* LIST */}
        <div className={styles.listSection}>
          <h2>📋 My Complaints</h2>

          {complaints.length > 0 ? (
            complaints.map((c) => (
              <div key={c._id} className={styles.card}>
                <div className={styles.topRow}>
                  <h3>{c.complainttitle}</h3>
                  <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>

                <p className={styles.content}>{c.complaintcontent}</p>

                {c.complaintreply && (
                  <div className={styles.reply}>
                    <strong>Admin Response:</strong>
                    <p>{c.complaintreply}</p>
                  </div>
                )}

                <div className={styles.bottomRow}>
                  <span className={`${styles.status} ${c.complaintstatus === 1 ? styles.replied : styles.pending}`}>
                    {c.complaintstatus === 1 ? "Replied" : "Pending"}
                  </span>

                  <button onClick={() => handleDelete(c._id)} className={styles.deleteBtn}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.emptyState}>
              You haven't filed any complaints yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Complaint;