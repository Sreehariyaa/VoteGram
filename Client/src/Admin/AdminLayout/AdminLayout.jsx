import React from 'react';
import style from './AdminLayout.module.css';
import AdminRoutes from '../../Routers/AdminRoutes';
import Sidebar from '../Components/Sidebar/Sidebar';
import Navbar from '../Components/Navbar/Navbar';

const AdminLayout = () => {
  return (
    <div className={style.layoutContainer}>
      {/* Sidebar - Fixed on the left */}
      <aside className={style.sidebarWrapper}>
        <Sidebar />
      </aside>

      {/* Main Content - Takes remaining width */}
      <div className={style.mainWrapper}>
        <header className={style.navbarWrapper}>
          <Navbar />
        </header>

        {/* This is the only part that should scroll */}
        <main className={style.routeContent}>
          <AdminRoutes />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;