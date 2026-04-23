import React, { useEffect, useState } from "react";
import style from "./Sidebar.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

const Sidebar = () => {
  const uid = sessionStorage.getItem("uid");
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!uid) return;
    const loadUser = async () => {
      try {
        const res = await axios.get(`${API}/user/${uid}`);
        setUser(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    loadUser();
  }, [uid]);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      sessionStorage.clear();
      navigate("/guest");
    }
  };

  return (
    <aside className={style.sidebar}>
      {/* Fixed Profile Header */}
      <div className={style.profileSection}>
        <div className={style.imageWrapper}>
          <img
            src={user?.userphoto ? `${API}${user.userphoto}` : "/default-user.png"}
            alt="profile"
            className={style.profileImage}
          />
          <span className={style.onlineStatus}></span>
        </div>
        <div className={style.profileDetails}>
          <h4 className={style.profileName}>{user?.username || "Voter"}</h4>
          <span className={style.userRole}>Verified Citizen</span>
        </div>
      </div>

      {/* Scrollable Menu Content */}
      <nav className={style.scrollableMenu}>
        <div className={style.section}>
          <p className={style.sectionLabel}>Main Menu</p>
          <Link 
            className={`${style.menuItem} ${isActive('/user/userdash') ? style.active : ''}`} 
            to="/user/userdash"
          >
            <span className={style.icon}>🏠</span> Dashboard
          </Link>
          <Link 
            className={`${style.menuItem} ${isActive('/user/mywardcampaigns') ? style.active : ''}`} 
            to="/user/mywardcampaigns"
          >
            <span className={style.icon}>📢</span> Campaigns
          </Link>
          <Link 
            className={`${style.menuItem} ${isActive('/user/myprofile') ? style.active : ''}`} 
            to="/user/myprofile"
          >
            <span className={style.icon}>👤</span> Profile
          </Link>
        </div>

        <div className={style.section}>
          <p className={style.sectionLabel}>Engagement</p>
          <div className={style.menuItem}><span className={style.icon}>❤️</span> Likes</div>
          <div className={style.menuItem}><span className={style.icon}>💬</span> Comments</div>
          <div className={style.menuItem}><span className={style.icon}>📜</span> Participation</div>
        </div>
        
        <div className={style.section}>
          <p className={style.sectionLabel}>System</p>
          <div className={style.menuItem}><span className={style.icon}>⚙️</span> Settings</div>
          <div className={style.menuItem}><span className={style.icon}>🛡️</span> Security</div>
          <div className={style.menuItem}><span className={style.icon}>❓</span> Support</div>
        </div>
      </nav>

      {/* Fixed Bottom Action */}
      <div className={style.footerSection}>
        <button className={style.menuItemLogout} onClick={handleLogout}>
          <span className={style.icon}>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;