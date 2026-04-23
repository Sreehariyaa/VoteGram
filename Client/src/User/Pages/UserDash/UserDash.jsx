import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./UserDash.module.css";
import { useNavigate } from "react-router";

const API = "http://localhost:5000";

const UserDash = () => {
  const [candidates, setCandidates] = useState([]);
  const [elections, setElections] = useState([]);
  const uid = sessionStorage.getItem("uid");
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      if (!uid) return;
      const [candRes, elecRes] = await Promise.all([
        axios.get(`${API}/candidates/${uid}`),
        axios.get(`${API}/election`)
      ]);
      setCandidates(candRes.data.data || []);
      setElections(elecRes.data.data || []);
    } catch (err) {
      console.error("Data fetch error", err);
    }
  };

  useEffect(() => { loadData(); }, [uid]);

  const getStatus = (electionDate) => {
    const now = new Date();
    const ed = new Date(electionDate);
    const isSameDay = now.toDateString() === ed.toDateString();
    const hour = now.getHours();

    if (isSameDay && hour >= 8 && hour < 18) return "LIVE";
    if (now < ed) return "UPCOMING";
    return "COMPLETED";
  };

  if (!uid) return <div className={style.centered}>Please login to access your dashboard.</div>;

  return (
    <div className={style.container}>
      <header className={style.dashHeader}>
        <div>
          <h1 className={style.mainTitle}>Citizen Dashboard</h1>
          <p className={style.subtitle}>Stay updated with elections and candidates in your ward.</p>
        </div>
        <button className={style.feedBtn} onClick={() => navigate("/user/mywardcampaigns")}>
          <span>📢</span> View Ward Campaigns
        </button>
      </header>

      {/* ELECTION TRACKER */}
      <section className={style.section}>
        <h2 className={style.sectionTitle}>Election Tracker</h2>
        <div className={style.electionGrid}>
          {elections.map((e) => {
            const status = getStatus(e.electionfordate);
            return (
              <div key={e._id} className={`${style.electionCard} ${style[status.toLowerCase()]}`}>
                <div className={style.cardHeader}>
                  <span className={style.dateLabel}>{new Date(e.electionfordate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  <span className={`${style.badge} ${style[status]}`}>{status}</span>
                </div>
                <h3 className={style.electionName}>{e.electiondetails}</h3>
                {status === "LIVE" && <div className={style.pulse}></div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* WARD CANDIDATES GRID */}
      <section className={style.section}>
        <h2 className={style.sectionTitle}>Ward Candidates</h2>
        <div className={style.candidateGrid}>
          {candidates.length > 0 ? (
            candidates.map((item) => (
              <div key={item._id} className={style.candidateCard}>
                <div className={style.symbolWrapper}>
                  {item.candidate_sign ? (
                    <img src={`${API}${item.candidate_sign}`} alt="Symbol" />
                  ) : (
                    <div className={style.placeholderSign}>?</div>
                  )}
                </div>
                <div className={style.candidateInfo}>
                  <h4>{item.userid?.username || "Unknown Candidate"}</h4>
                  <p>Party Sign: <strong>{item.candidate_signname || "Independent"}</strong></p>
                </div>
              </div>
            ))
          ) : (
            <div className={style.emptyState}>No candidates registered for your ward yet.</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserDash;