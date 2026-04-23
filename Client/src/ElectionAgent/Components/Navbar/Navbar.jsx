import React from 'react';
import style from './Navbar.module.css';
import { Link } from 'react-router-dom'; // Ensure this is 'react-router-dom'
import img from '/votegram.png';

const Navbar = () => {
  return (
    <nav className={style.navbar}>
      <div className={style.navContainer}>
        <div className={style.logoSection}>
          <img src={img} alt="Votegram Logo" className={style.logoImg} />
          <span className={style.portalName}>Agent Portal</span>
        </div>
        
        <div className={style.linkMain}>
          <Link className={style.navLink} to="/agent/agentdash">Dashboard</Link>
          <Link className={style.navLink} to="/agent/myprofile">Profile</Link>
          <Link className={style.navLink} to="/agent/verifyusers">Verify User</Link>
          <Link className={style.navLink} to="/agent/acceptedusers">Users</Link>
          <Link className={style.navLink} to="/agent/viewcandidateapplications">Applications</Link>
          <Link className={style.navLink} to="/agent/viewwardcampaigns">Campaign</Link>
          <Link className={style.navLink} to="/agent/verifyvote">Verify Vote</Link>
          <Link className={style.navLink} to="/agent/winners">Result</Link>
          <Link className={style.navLink} to="/agent/changepassword">Change Password</Link>
          
          <Link className={style.logoutBtn} to="/login">Logout</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;