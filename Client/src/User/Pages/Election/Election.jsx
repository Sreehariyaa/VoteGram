import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./Election.module.css";

const API = "http://localhost:5000";

const Election = () => {
  const [candidates, setCandidates] = useState([]);
  const uid = sessionStorage.getItem("uid");

  const loadCandidates = async () => {
    try {
      if (!uid) return;
      const res = await axios.get(`${API}/candidates/${uid}`);
      setCandidates(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleVote = async (id) => {
    if (!window.confirm("Are you sure you want to cast your vote for this candidate? This action cannot be undone.")) return;
    
    try {
      await axios.post(`${API}/vote/${id}`, { userid: uid });
      alert("Vote Submitted Successfully ✅");
    } catch (err) {
      alert(err.response?.data?.message || "Vote failed");
    }
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  if (!uid) return <div className={style.centered}>Please login to participate.</div>;

  return (
    <div className={style.pageWrapper}>
      <div className={style.headerSection}>
        <h2 className={style.title}>Secure Digital Ballot</h2>
        <p className={style.subtitle}>Your vote is encrypted and anonymous. Select your preferred candidate below.</p>
      </div>

      <div className={style.ballotGrid}>
        {candidates.length > 0 ? (
          candidates.map((item) => (
            <div key={item._id} className={style.ballotCard}>
              <div className={style.symbolWrapper}>
                {item.candidate_sign ? (
                  <img src={`${API}${item.candidate_sign}`} alt="symbol" className={style.symbolImg} />
                ) : (
                  <div className={style.symbolPlaceholder}>?</div>
                )}
              </div>
              
              <div className={style.candidateInfo}>
                <h3 className={style.candidateName}>{item.userid?.username || "Independent"}</h3>
                <span className={style.signName}>{item.candidate_signname || "No Party Name"}</span>
              </div>

              <button className={style.voteBtn} onClick={() => handleVote(item._id)}>
                Cast Vote
              </button>
            </div>
          ))
        ) : (
          <div className={style.noCandidates}>
            <span className={style.icon}>🗳️</span>
            <p>No active elections found for your ward at this moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Election;