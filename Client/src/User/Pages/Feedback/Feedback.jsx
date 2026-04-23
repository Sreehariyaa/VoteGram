import React, { useState } from "react";
import axios from "axios";
import styles from "./Feedback.module.css";

const API = "http://localhost:5000";

const Feedback = () => {
  const [content, setContent] = useState("");
  const uid = sessionStorage.getItem("uid");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      alert("Please write something before submitting.");
      return;
    }

    try {
      const res = await axios.post(`${API}/feedback`, {
        feedbackcontent: content,
        userid: uid,
      });
      alert(res.data.message);
      setContent("");
    } catch (err) {
      console.error("Error submitting feedback", err);
      alert("Failed to submit feedback.");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Your Feedback</h1>
        <p className={styles.subtitle}>
          Help us improve the voting experience. Share your thoughts or suggestions with us.
        </p>
        
        <form onSubmit={handleSubmit}>
          <textarea
            className={styles.textarea}
            placeholder="Tell us what's on your mind..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
          
          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;