import React from 'react';
import style from './Navbar.module.css';

const Navbar = () => {
  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/login"; // Or your navigation logic
  };

  return (
    <nav className={style.navbar}>
      <div className={style.left}>
        <h1 className={style.title}>Dashboard Overview</h1>
      </div>

      <div className={style.right}>
        <div className={style.adminInfo}>
          <div className={style.avatar}>A</div>
          <span className={style.adminName}>System Administrator</span>
        </div>
        
        <button className={style.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;