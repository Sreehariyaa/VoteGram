import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Feedback.module.css";

const API = "http://localhost:5000";

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const loadFeedbacks = async () => {
    try {
      const res = await axios.get(`${API}/feedback`);
      setFeedbacks(res.data.data || []);
    } catch (err) {
      console.error("Error fetching feedbacks", err);
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this feedback?")) return;
    try {
      await axios.delete(`${API}/feedback/${id}`);
      loadFeedbacks();
    } catch (err) {
      console.error("Error deleting feedback", err);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.mainTitle}>
        <span>💬</span> Community Feedback
      </h1>

      {feedbacks.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>No feedback messages received yet.</h2>
        </div>
      ) : (
        <div className={styles.feedbackList}>
          {feedbacks.map((f) => (
            <div key={f._id} className={styles.card}>
              <div className={styles.contentBody}>
                <div className={styles.meta}>
                  <span>👤 {f.userid?.username || "Unknown"}</span>
                  <span>📧 {f.userid?.useremail || "-"}</span>
                  <span>📅 {new Date(f.createdAt).toLocaleDateString()}</span>
                </div>
                <p className={styles.feedbackText}>{f.feedbackcontent}</p>
              </div>
              
              <button 
                className={styles.deleteBtn}
                onClick={() => handleDelete(f._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Feedback;