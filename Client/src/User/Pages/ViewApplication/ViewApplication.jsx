import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import style from "./ViewApplication.module.css";

const API = "http://localhost:5000";

const ViewMyApplications = () => {
  const uid = sessionStorage.getItem("uid");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!uid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/user/applications/${uid}`);
      setList(res.data.data || []);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const formatDate = (val) => {
    if (!val) return "-";
    return new Date(val).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  const getStatusInfo = (n) => {
    switch (n) {
      case 0: return { text: "Pending Review", class: style.statusPending };
      case 1: return { text: "Accepted - Pay Fee", class: style.statusAction };
      case 2: return { text: "Rejected", class: style.statusRejected };
      case 3: return { text: "Verified Candidate", class: style.statusVerified };
      default: return { text: "Unknown", class: "" };
    }
  };

  if (!uid) return <div className={style.centered}>Please login to view applications</div>;

  return (
    <div className={style.container}>
      <header className={style.header}>
        <h2>Candidacy Applications</h2>
        <p>Monitor the progress of your election submissions.</p>
      </header>

      {loading ? (
        <div className={style.loader}>Synchronizing data...</div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.modernTable}>
            <thead>
              <tr>
                <th>Election & Ward</th>
                <th>Region Details</th>
                <th>Candidate Symbol</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.length > 0 ? (
                list.map((c) => {
                  const status = getStatusInfo(c.candidatestatus);
                  return (
                    <tr key={c._id}>
                      <td>
                        <div className={style.electionCell}>
                          <span className={style.electionTitle}>{c.electionid?.electiondetails}</span>
                          <small className={style.electionDate}>Date: {formatDate(c.electionid?.electionfordate)}</small>
                          <span className={style.wardName}>Ward: {c.wardid?.wardname}</span>
                        </div>
                      </td>
                      <td>
                        <div className={style.regionCell}>
                          <span>{c.wardid?.sectionsubid?.districtid?.districtname}</span>
                          <small>{c.wardid?.sectionsubid?.sectionid?.sectionname} - {c.wardid?.sectionsubid?.sectionsubname}</small>
                        </div>
                      </td>
                      <td>
                        <div className={style.symbolCell}>
                          <span className={style.symbolName}>{c.candidate_signname}</span>
                          {c.candidate_sign && (
                            <a href={`${API}${c.candidate_sign}`} target="_blank" rel="noreferrer" className={style.viewLink}>
                              View Sign
                            </a>
                          )}
                        </div>
                      </td>
                      <td className={style.dateText}>{formatDate(c.candidatesubmissiondate)}</td>
                      <td>
                        <span className={`${style.statusBadge} ${status.class}`}>
                          {status.text}
                        </span>
                      </td>
                      <td>
                        {c.candidatestatus === 1 ? (
                          <Link to={`/payment/${c._id}`} className={style.payBtn}>
                            Pay Now
                          </Link>
                        ) : c.candidatestatus === 3 ? (
                          <span className={style.paidText}>✅ Completed</span>
                        ) : (
                          <span className={style.dimText}>Waiting</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className={style.emptyState}>No applications found in your history.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewMyApplications;