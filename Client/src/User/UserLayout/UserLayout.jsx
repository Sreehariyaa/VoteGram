import React from "react";
import style from "./UserLayout.module.css";
import Navbar from "../Components/Navbar/Navbar";
import UserRoutes from "../../Routers/UserRoutes";
import Sidebar from "../Components/Sidebar/Sidebar";
import RightPanel from "../Components/RightPanel/RightPanel";

const UserLayout = () => {
  return (
    <div className={style.layoutContainer}>
      {/* Top Navigation */}
      <Navbar />

      <div className={style.mainWrapper}>
        {/* Navigation Sidebar */}
        <aside className={style.sidebarArea}>
          <Sidebar />
        </aside>

        {/* Dynamic Route Content */}
        <main className={style.contentArea}>
          <div className={style.scrollContainer}>
            <UserRoutes />
          </div>
        </main>

        {/* Info/Notification Panel */}
        <aside className={style.rightPanelArea}>
          <RightPanel />
        </aside>
      </div>
    </div>
  );
};

export default UserLayout;