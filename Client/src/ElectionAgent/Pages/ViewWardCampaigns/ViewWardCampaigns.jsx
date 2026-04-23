import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from './ViewWardCampaigns.module.css';

const API = "http://localhost:5000";

const ViewWardCampaigns = () => {
  const eid = sessionStorage.getItem("eid");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!eid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/agent/campaigns/${eid}`);
      setList(res.data.data || []);
    } catch (err) {
      alert("Failed to load campaigns");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const formatDate = (val) => {
    if (!val) return "-";
    const d = new Date(val);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  if (!eid) return <div className={styles.centered}>Please login to monitor campaigns.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h3>Ward Campaign Monitor</h3>
          <p>Tracking promotional materials and manifestos for your assigned jurisdictions.</p>
        </div>
        <div className={styles.badgeCount}>{list.length} Active Campaigns</div>
      </div>

      {loading ? (
        <div className={styles.loader}>Fetching materials...</div>
      ) : (
        <div className={styles.campaignGrid}>
          {list.map((x) => (
            <div key={x._id} className={styles.campaignCard}>
              <div className={styles.cardHeader}>
                <div className={styles.candidateInfo}>
                  <span className={styles.candidateName}>{x.candidateid?.userid?.username}</span>
                  <span className={styles.wardLabel}>Ward {x.candidateid?.wardid?.wardname}</span>
                </div>
                <span className={styles.postDate}>{formatDate(x.campaigndatetime || x.createdAt)}</span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.electionTag}>
                  <strong>Election:</strong> {x.candidateid?.electionid?.electiondetails}
                </div>
                <p className={styles.detailsText}>{x.campaigndetails}</p>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.metaInfo}>
                  <span>Candidate: {x.candidateid?.userid?.useremail}</span>
                  <span>Election Date: {formatDate(x.candidateid?.electionid?.electionfordate)}</span>
                </div>
                {x.campaignfile && (
                  <a 
                    href={`${API}${x.campaignfile}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className={styles.viewBtn}
                  >
                    View Attached File
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && list.length === 0 && (
        <div className={styles.emptyState}>
          <p>No campaign materials have been posted for your wards yet.</p>
        </div>
      )}
    </div>
  );
};

export default ViewWardCampaigns;