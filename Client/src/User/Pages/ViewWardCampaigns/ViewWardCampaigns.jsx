import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import style from "./ViewWardCampaigns.module.css";

const API = "http://localhost:5000";

const ViewWardCampaigns = () => {
  const uid = sessionStorage.getItem("uid");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [likeCounts, setLikeCounts] = useState({});
  const [likedSet, setLikedSet] = useState(new Set());
  const [commentsMap, setCommentsMap] = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [editId, setEditId] = useState("");
  const [editText, setEditText] = useState("");

  const campaignIds = useMemo(() => list.map((x) => x._id), [list]);

  const load = async () => {
    if (!uid) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API}/user/campaigns/${uid}`);
      setList(res.data.data || []);
    } catch {
      alert("Failed to load campaigns");
    } finally {
      setLoading(false);
    }
  };

  const loadLikes = async (ids) => {
    if (!uid || ids.length === 0) return;
    try {
      const res = await axios.get(`${API}/like/summary`, {
        params: { userid: uid, campaignIds: ids.join(",") },
      });
      setLikeCounts(res.data.counts || {});
      setLikedSet(new Set(res.data.likedSet || []));
    } catch {}
  };

  const loadCommentsForCampaign = async (campaignId) => {
    try {
      const res = await axios.get(`${API}/comment/${campaignId}`);
      setCommentsMap((prev) => ({ ...prev, [campaignId]: res.data.data || [] }));
    } catch {}
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (campaignIds.length > 0) {
      campaignIds.forEach(id => loadCommentsForCampaign(id));
      loadLikes(campaignIds);
      const interval = setInterval(() => loadLikes(campaignIds), 5000);
      return () => clearInterval(interval);
    }
  }, [campaignIds]);

  const toggleLike = async (campaignId) => {
    try {
      const res = await axios.post(`${API}/like/toggle`, { userid: uid, campaignid: campaignId });
      setLikedSet(prev => {
        const next = new Set(prev);
        res.data.liked ? next.add(campaignId) : next.delete(campaignId);
        return next;
      });
      setLikeCounts(prev => ({ ...prev, [campaignId]: res.data.count }));
    } catch {}
  };

  const addComment = async (campaignId) => {
    const text = (commentInput[campaignId] || "").trim();
    if (!text) return;
    try {
      await axios.post(`${API}/comment`, { userid: uid, campaignid: campaignId, commentcontent: text });
      setCommentInput(prev => ({ ...prev, [campaignId]: "" }));
      loadCommentsForCampaign(campaignId);
    } catch {}
  };

  const deleteComment = async (campaignId, commentId) => {
    if (!window.confirm("Delete comment?")) return;
    try {
      await axios.delete(`${API}/comment/${commentId}`, { params: { userid: uid } });
      loadCommentsForCampaign(campaignId);
    } catch {}
  };

  if (!uid) return <div className={style.centered}>Please login</div>;

  return (
    <div className={style.feedPage}>
      <div className={style.feedContainer}>
        {loading && <div className={style.loader}>Updating Feed...</div>}

        {list.map((x) => {
          const id = x._id;
          const liked = likedSet.has(id);
          const count = likeCounts[id] || 0;
          const comments = commentsMap[id] || [];

          return (
            <div key={id} className={style.postCard}>
              {/* HEADER */}
              <div className={style.postHeader}>
                <div className={style.headerLeft}>
                  <img
                    src={x.candidateid?.userid?.userphoto ? `${API}${x.candidateid.userid.userphoto}` : "/default-user.png"}
                    alt="profile"
                    className={style.avatar}
                  />
                  <div className={style.headerInfo}>
                    <span className={style.username}>{x.candidateid?.userid?.username || "Candidate"}</span>
                    <span className={style.wardBadge}>Ward {x.candidateid?.wardid?.wardname || "-"}</span>
                  </div>
                </div>
                <div className={style.liveDot}></div>
              </div>

              {/* CAMPAIGN IMAGE */}
              <div className={style.imageContainer}>
                {x.campaignfile ? (
                  <img src={`${API}${x.campaignfile}`} alt="campaign" className={style.postImage} />
                ) : (
                  <div className={style.textPostPlaceholder}>Official Campaign Update</div>
                )}
              </div>

              {/* ACTIONS */}
              <div className={style.actionSection}>
                <div className={style.iconRow}>
                  <button 
                    className={`${style.actionBtn} ${liked ? style.activeLike : ""}`} 
                    onClick={() => toggleLike(id)}
                  >
                    {liked ? "❤️" : "🤍"}
                  </button>
                  <span className={style.likesDisplay}>{count} likes</span>
                </div>
                
                <div className={style.caption}>
                  <span className={style.captionUser}>{x.candidateid?.userid?.username}</span>
                  <span className={style.electionMeta}>
                    {x.candidateid?.electionid?.electiondetails} • {new Date(x.candidateid?.electionid?.electionfordate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* COMMENTS AREA */}
              <div className={style.commentArea}>
                <div className={style.commentList}>
                  {comments.slice(-3).map((c) => (
                    <div key={c._id} className={style.commentRow}>
                      <p>
                        <span className={style.commentUser}>{c.userid?.username || "User"}</span>
                        {c.commentcontent}
                      </p>
                      {String(c.userid?._id || c.userid) === String(uid) && (
                        <button className={style.delBtn} onClick={() => deleteComment(id, c._id)}>×</button>
                      )}
                    </div>
                  ))}
                </div>

                {/* INPUT */}
                <div className={style.inputWrapper}>
                  <input
                    value={commentInput[id] || ""}
                    onChange={(e) => setCommentInput(prev => ({ ...prev, [id]: e.target.value }))}
                    placeholder="Add a comment..."
                  />
                  <button onClick={() => addComment(id)} disabled={!commentInput[id]}>Post</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewWardCampaigns;