import React from "react";
import UserLayout from "../User/UserLayout/UserLayout";
import AdminLayout from "../Admin/AdminLayout/AdminLayout";
import GuestLayout from "../Guest/GuestLayout/GuestLayout";
import { Route, Routes } from "react-router";
import ElectionAgentLayout from "../ElectionAgent/ElectionAgentLayout/ElectionAgentLayout";
import Payment from "../User/Pages/Payment/Payment";
const GlobalRoutes = ()=>{
return(
<Routes>
      <Route path="admin/*" element={<AdminLayout />} />
      <Route path="/*" element={<GuestLayout />} />
      <Route path="user/*" element={<UserLayout />} />
      <Route path="agent/*" element={<ElectionAgentLayout />} />
        <Route path="payment/:id" element={<Payment />} ></Route>
      

    </Routes>
)
}
export default GlobalRoutes