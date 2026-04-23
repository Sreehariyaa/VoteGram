import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./UserCampaign.module.css";

const API = "http://localhost:5000";

const UserCampaign = () => {
  const uid = sessionStorage.getItem("uid");

  const [list, setList] = useState([]);
  const [myCandidate, setMyCandidate] = useState(null);
  const [campaigndetails, setCampaigndetails] = useState("");
  const [campaignfile, setCampaignfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadCampaigns = async () => {
    try {
      const res = await axios.get(`${API}/campaign/user/${uid}`);
      setList(res.data.data || []);
    } catch (err) {
      alert("Failed to load campaigns");
    }
  };

  const loadMyCandidate = async () => {
    try {
      const res = await axios.get(`${API}/candidate/my-approved/${uid}`);
      setMyCandidate(res.data.data || null);
    } catch (err) {
      setMyCandidate(null);
    }
  };

  useEffect(() => {
    if (!uid) return;
    loadCampaigns();
    loadMyCandidate();
  }, [uid]);

  const addCampaign = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!campaigndetails.trim()) return alert("Enter campaign details");
    if (!campaignfile) return alert("Select campaign file");

    try {
      setLoading(true);
      const fd = new FormData();
      fd.append("userid", uid);
      fd.append("campaigndetails", campaigndetails.trim());
      fd.append("campaignfile", campaignfile);

      const res = await axios.post(`${API}/campaign`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message || "Campaign launched successfully!");
      setCampaigndetails("");
      setCampaignfile(null);
      loadCampaigns();
    } catch (err) {
      alert(err.response?.data?.message || "Launch failed");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (val) => {
    if (!val) return "-";
    return new Date(val).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  if (!uid) return <div className={styles.centered}>Please login to access campaigns.</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Campaign Manager</h2>
        <p>Promote your vision to the voters of your ward.</p>
      </header>

      {myCandidate ? (
        <section className={styles.formSection}>
          <div className={styles.card}>
            <h3>Launch New Campaign</h3>
            <form onSubmit={addCampaign} className={styles.campaignForm}>
              <div className={styles.inputGroup}>
                <label>Campaign Pitch / Details</label>
                <textarea
                  placeholder="Describe your goals or the focus of this campaign..."
                  value={campaigndetails}
                  onChange={(e) => setCampaigndetails(e.target.value)}
                  rows="4"
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Media Attachment (Image, Video, or PDF)</label>
                <div className={styles.fileUpload}>
                  <input
                    type="file"
                    id="fileInput"
                    onChange={(e) => setCampaignfile(e.target.files?.[0] || null)}
                  />
                  <label htmlFor="fileInput" className={styles.fileLabel}>
                    {campaignfile ? campaignfile.name : "Click to upload media"}
                  </label>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Publishing..." : "Launch Campaign"}
              </button>
            </form>
          </div>
        </section>
      ) : (
        <div className={styles.infoBox}>
          <span className={styles.infoIcon}>🛡️</span>
          <p>Campaign features are reserved for <strong>Approved Final Candidates</strong>. Your application is currently being processed.</p>
        </div>
      )}

      <section className={styles.listSection}>
        <h3>Your Published Campaigns</h3>
        <div className={styles.tableWrapper}>
          <table className={styles.modernTable}>
            <thead>
              <tr>
                <th>Date Published</th>
                <th>Election & Ward</th>
                <th>Details</th>
                <th>Attachment</th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => (
                <tr key={c._id}>
                  <td><strong>{formatDate(c.campaigndatetime)}</strong></td>
                  <td>
                    <div className={styles.electionMeta}>
                      <span>{c.candidateid?.electionid?.electiondetails}</span>
                      <small>Ward: {c.candidateid?.wardid?.wardname}</small>
                    </div>
                  </td>
                  <td className={styles.detailsCell}>{c.campaigndetails}</td>
                  <td>
                    {c.campaignfile ? (
                      <a href={`${API}${c.campaignfile}`} target="_blank" rel="noreferrer" className={styles.viewLink}>
                        View Media
                      </a>
                    ) : "-"}
                  </td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr>
                  <td colSpan="4" className={styles.emptyRow}>No campaigns published yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default UserCampaign;