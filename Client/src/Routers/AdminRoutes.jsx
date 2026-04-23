import React from "react";
import District from "../Admin/Pages/District/District";
import { Route, Routes } from "react-router";
import Section from "../Admin/Pages/Section/Section";
import AdminReg from "../Admin/Pages/AdminReg/AdminReg";
import Ward from "../Admin/Pages/Ward/Ward";
import SectionSub from "../Admin/Pages/SectionSub/SectionSub";
import Election from "../Admin/Pages/Election/Election";
import AssignAgent from "../Admin/Pages/AssignAgent/AssignAgent";
import VerifyAgent from "../Admin/Pages/VerifyAgent/VerifyAgent";
import AdminDash from "../Admin/Pages/AdminDash/AdminDash";
import Complaints from "../Admin/Pages/Complaints/Complaints";
import Feedback from "../Admin/Pages/Feedbacks/Feedback";


const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="district" element={<District />}></Route>
      <Route path="sectionports" element={<Section />}></Route>
      <Route path="adminreg" element={<AdminReg />}></Route>
      <Route path="ward" element={<Ward />}></Route>
      <Route path="sectionsubports" element={<SectionSub />}></Route>
      <Route path="election" element={<Election />}></Route>
      <Route path="assignagent" element={<AssignAgent />}></Route>
      <Route path="electionagents" element={<VerifyAgent />}></Route>
      <Route path="admindash" element={<AdminDash />}></Route>
      <Route path="complaints" element={<Complaints />}></Route>
      <Route path="feedbacks" element={<Feedback />}></Route>

    </Routes>
  )
}
export default AdminRoutes