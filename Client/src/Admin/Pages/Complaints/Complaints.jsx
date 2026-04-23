import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Complaints.module.css";

const API = "http://localhost:5000";

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [replies, setReplies] = useState({}); // To hold reply text for each card

  const loadComplaints = async () => {
    try {
      const res = await axios.get(`${API}/complaint`);
      setComplaints(res.data.data || []);
    } catch (err) {
      console.error("Error fetching complaints", err);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleReplyChange = (id, value) => {
    setReplies({ ...replies, [id]: value });
  };

  const submitReply = async (id) => {
    const replyText = replies[id];
    if (!replyText || !replyText.trim()) {
      alert("Please enter a reply");
      return;
    }

    try {
      await axios.put(`${API}/complaint-reply/${id}`, {
        complaintreply: replyText,
      });
      alert("Reply sent");
      setReplies({ ...replies, [id]: "" });
      loadComplaints();
    } catch (err) {
      console.error("Error sending reply", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint permanently?")) return;
    try {
      await axios.delete(`${API}/complaint/${id}`);
      loadComplaints();
    } catch (err) {
      console.error("Error deleting complaint", err);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.mainTitle}>User Complaints</h1>
      
      {complaints.length === 0 ? (
        <div style={{textAlign: 'center', marginTop: '3rem', color: '#8b949e'}}>
          <h2>No complaints found.</h2>
        </div>
      ) : (
        <div className={styles.complaintGrid}>
          {complaints.map((c) => (
            <div key={c._id} className={styles.card}>
              <div className={styles.userInfo}>
                <span>👤 {c.userid?.username || 'Guest'}</span>
                <span>📅 {new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
              
              <h3 className={styles.title}>{c.complainttitle}</h3>
              <p className={styles.content}>{c.complaintcontent}</p>

              {c.complaintstatus === 1 && (
                <div className={styles.repliedSection}>
                  <div className={styles.repliedBadge}>✓ Replied</div>
                  <div className={styles.prevReply}>
                    <strong>Response:</strong> {c.complaintreply}
                  </div>
                </div>
              )}

              <div className={styles.replyArea}>
                <textarea
                  className={styles.textarea}
                  placeholder="Type your reply here..."
                  value={replies[c._id] || ""}
                  onChange={(e) => handleReplyChange(c._id, e.target.value)}
                ></textarea>
              </div>

              <div className={styles.actions}>
                <button 
                  className={styles.replyBtn} 
                  onClick={() => submitReply(c._id)}
                >
                  {c.complaintstatus === 1 ? "Update Reply" : "Send Reply"}
                </button>
                <button 
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(c._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Complaints;