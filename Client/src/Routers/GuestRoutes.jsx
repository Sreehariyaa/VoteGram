import React from "react";
import { Route, Routes } from "react-router";
import Login from "../Guest/Pages/Login/Login";
import Register from "../Guest/Pages/Register/Register";
import AgentRegister from "../Guest/Pages/AgentRegisteration/AgentRegister";
import Home from "../Guest/Pages/Home/Home";
const GuestRoutes = ()=>{
return(
<Routes>
  <Route path="" element={<Home/>}></Route>
  <Route path="login" element={<Login/>}></Route>
  <Route path="register" element={<Register/>}></Route>
  <Route path="agentreg" element={<AgentRegister/>}></Route>
  </Routes>
)
}
export default GuestRoutes