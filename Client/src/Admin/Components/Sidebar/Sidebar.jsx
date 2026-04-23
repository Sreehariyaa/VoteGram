import React from 'react';
import { NavLink } from 'react-router-dom'; 
import style from './Sidebar.module.css';
import img from '/votegram.png';

const Sidebar = () => {
  return (
    <aside className={style.sidebar}>
      {/* Logo Section */}
      <div className={style.logoBox}>
        <img src={img} alt="Votegram Logo" className={style.logoImg} />
        <span className={style.logoText}>Votegram</span>
      </div>

      {/* Navigation Menu */}
      <nav className={style.menu}>
        <small className={style.menuLabel}>ADMINISTRATION</small>

        <NavLink to="/admin/admindash" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>🏠</span> Dashboard
        </NavLink>
        
        <NavLink to="/admin/district" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>📍</span> District
        </NavLink>
        
        <NavLink to="/admin/sectionports" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>⚓</span> Section Port
        </NavLink>

        <NavLink to="/admin/sectionsubports" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>🌿</span> Sub Port
        </NavLink>

        <NavLink to="/admin/ward" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>🏛️</span> Ward
        </NavLink>

        <div className={style.divider}></div>
        <small className={style.menuLabel}>MANAGEMENT</small>

        <NavLink to="/admin/election" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>🗳️</span> Election
        </NavLink>

        <NavLink to="/admin/electionagents" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>✅</span> Verify Agent
        </NavLink>
        

        <NavLink to="/admin/assignagent" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>👤</span> Assign Agent
        </NavLink>

        <NavLink to="/admin/adminreg" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>📝</span> Registration
        </NavLink>
        <NavLink to="/admin/feedbacks" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>💬</span> Feedbacks
        </NavLink>
        <NavLink to="/admin/complaints" className={({ isActive }) => isActive ? `${style.menuItem} ${style.active}` : style.menuItem}>
          <span className={style.icon}>🚨</span> Complaints
        </NavLink>
      </nav>

      
    </aside>
  );
};

export default Sidebar;