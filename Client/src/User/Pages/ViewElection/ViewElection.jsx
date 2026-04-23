import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import style from "./ViewElection.module.css";

const API = "http://localhost:5000";

const ViewElection = () => {
  const uid = sessionStorage.getItem("uid");
  const navigate = useNavigate();

  const [list, setList] = useState([]);
  const [onlyUpcoming, setOnlyUpcoming] = useState(false);
  const [applied, setApplied] = useState({});

  const load = async () => {
    try {
      const res = await axios.get(`${API}/election`);
      setList(res.data.data || []);
    } catch (err) {
      console.error("Failed to load elections", err);
    }
  };

  const loadApplied = async () => {
    try {
      const res = await axios.get(`${API}/candidate/applied/${uid}`);
      setApplied(res.data.data || {});
    } catch (err) {
      console.log("Failed to load applied elections");
    }
  };

  useEffect(() => {
    load();
    if (uid) loadApplied();
  }, [uid]);

  const formatDate = (val) => {
    if (!val) return "-";
    return new Date(val).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  const canApply = (electionfordate) => {
    if (!electionfordate) return false;
    const diffDays = Math.floor((new Date(electionfordate) - new Date().setHours(0,0,0,0)) / (1000 * 60 * 60 * 24));
    return diffDays > 20;
  };

  const remainingDays = (electionfordate) => {
    if (!electionfordate) return 0;
    return Math.floor((new Date(electionfordate) - new Date().setHours(0,0,0,0)) / (1000 * 60 * 60 * 24));
  };

  const showVotingLink = (electionfordate) => {
    if (!electionfordate) return false;
    const now = new Date();
    const ed = new Date(electionfordate);
    const isToday = now.toDateString() === ed.toDateString();
    return isToday && now.getHours() >= 8 && now.getHours() < 18;
  };

  const filtered = useMemo(() => {
    if (!onlyUpcoming) return list;
    const today = new Date().setHours(0,0,0,0);
    return list.filter((e) => new Date(e.electionfordate) >= today);
  }, [list, onlyUpcoming]);

  if (!uid) return <div className={style.errorMsg}>Please login to access elections.</div>;

  return (
    <div className={style.container}>
      <div className={style.header}>
        <div>
          <h2 className={style.title}>Election Portal</h2>
          <p className={style.subtitle}>View and participate in active democracy</p>
        </div>
        
        <div className={style.filterWrapper}>
          <label className={style.switch}>
            <input type="checkbox" checked={onlyUpcoming} onChange={(e)=>setOnlyUpcoming(e.target.checked)} />
            <span className={style.slider}></span>
          </label>
          <span className={style.filterLabel}>Show Only Upcoming</span>
        </div>
      </div>

      <div className={style.grid}>
        {filtered.map((e) => {
          const ok = canApply(e.electionfordate);
          const days = remainingDays(e.electionfordate);
          const alreadyApplied = applied[e._id] === 3;
          const isLive = showVotingLink(e.electionfordate);

          return (
            <div key={e._id} className={`${style.card} ${isLive ? style.liveCard : ""}`}>
              <div className={style.cardTop}>
                <span className={style.dateLabel}>{formatDate(e.electionfordate)}</span>
                {days > 0 && <span className={style.daysBadge}>{days} Days Left</span>}
                {days === 0 && <span className={style.liveBadge}>LIVE NOW</span>}
              </div>

              <div className={style.cardMain}>
                <h4 className={style.electionTitle}>{e.electiondetails}</h4>
                <div className={style.metaInfo}>
                  <span><strong>Published:</strong> {formatDate(e.electiondate)}</span>
                </div>
              </div>

              <div className={style.cardAction}>
                {isLive ? (
                  <button className={style.voteBtn} onClick={() => navigate("/user/election")}>
                    Cast Your Vote
                  </button>
                ) : alreadyApplied ? (
                  <button className={style.appliedBtn} disabled>Candidate Application Sent</button>
                ) : (
                  <div className={style.applyBox}>
                    <button 
                      className={style.applyBtn} 
                      disabled={!ok} 
                      onClick={() => navigate(`/user/electionsign/${e._id}`)}
                    >
                      Nominate Yourself
                    </button>
                    {!ok && days > 0 && (
                      <p className={style.warningText}>Nomination closed (20-day limit)</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewElection;