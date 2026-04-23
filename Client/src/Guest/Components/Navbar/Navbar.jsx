import React from 'react';
import { Link } from 'react-router-dom';
import style from './Navbar.module.css';
import img from '/votegram.png';

const Navbar = () => {
  return (
    <nav className={style.navbar}>
      <div className={style.navContainer}>
        {/* Brand Section */}
        <Link to="/" className={style.logoLink}>
          <div className={style.logo}>
            <img src={img} alt="Votegram Logo" />
            <span className={style.logoText}>
              Vote<span>gram</span>
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className={style.linkmain}>
          <Link className={style.navLink} to="/login">Login</Link>
          <Link className={style.navLink} to="/register">User Register</Link>
          <Link className={style.navLink} to="/agentreg">Agent Register</Link> 
        </div>
      </div>
    </nav>
  );
};

export default Navbar;