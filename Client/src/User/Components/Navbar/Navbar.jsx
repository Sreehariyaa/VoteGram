import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import style from './Navbar.module.css';
import img from '/votegram.png';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      sessionStorage.clear();
      navigate('/login'); // Adjust this path to your login route
    }
  };

  return (
    <nav className={style.navbar}>
      <div className={style.navContainer}>
        <Link className={style.logo} to="/user/userdash">
          <img src={img} alt="Votegram" />
          <span className={style.logoText}>
            Vote<span>gram</span>
          </span>
        </Link>

        <div className={style.linkmain}>
          <Link className={`${style.log} ${isActive('/user/myprofile') ? style.active : ''}`} to="/user/myprofile">MyProfile</Link>
          <Link className={`${style.log} ${isActive('/user/myelections') ? style.active : ''}`} to="/user/myelections">My Elections</Link>
          <Link className={`${style.log} ${isActive('/user/mycampaigns') ? style.active : ''}`} to="/user/mycampaigns">My Campaigns</Link>
          <Link className={`${style.log} ${isActive('/user/mywardcampaigns') ? style.active : ''}`} to="/user/mywardcampaigns">Ward Campaigns</Link>
          <Link className={`${style.log} ${isActive('/user/myapplication') ? style.active : ''}`} to="/user/myapplication">My Application</Link>
          <Link className={`${style.log} ${isActive('/user/complaint') ? style.active : ''}`} to="/user/complaint">Complaint</Link>
          <Link className={`${style.log} ${isActive('/user/feedback') ? style.active : ''}`} to="/user/feedback">Feedback</Link>
          <Link className={`${style.log} ${isActive('/user/winners') ? style.active : ''}`} to="/user/winners">Result</Link>
           {/* <Link className={`${style.log} ${isActive('/user/changepassword') ? style.active : ''}`} to="/user/changepassword">ChangePassword</Link> */}
          
          <button className={style.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;