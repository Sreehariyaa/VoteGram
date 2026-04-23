import React from 'react'
import { Route, Routes } from 'react-router'
import VerifyUser from '../ElectionAgent/Pages/VerifyUser/VerifyUser'
import EditProfile from '../ElectionAgent/Pages/EditProfile/EditProfile'
import AcceptedUser from '../ElectionAgent/Pages/AcceptedUser/AcceptedUser'
import ChangePassword from '../ElectionAgent/Pages/ChangePassword/ChangePassword'
import Myprofile from '../ElectionAgent/Pages/Myprofile/Myprofile'
import ViewCandidateApplications from '../ElectionAgent/Pages/ViewCandidateApplications/ViewCandidateApplications'
import ViewWardCampaigns from '../ElectionAgent/Pages/ViewWardCampaigns/ViewWardCampaigns'
import VerifyVoting from '../ElectionAgent/Pages/VerifyVoting/VerifyVoting'
import Winners from '../ElectionAgent/Pages/Winners/Winners'
import AgentDash from '../ElectionAgent/Pages/AgentDash/AgentDash'
import Home from '../User/Pages/Home/Home'


const AgentRoutes = () => {
  return (

    <Routes>
      <Route path="/verifyusers" element={<VerifyUser />} />
      <Route path="/editprofile" element={<EditProfile />} />
      <Route path="/acceptedusers" element={<AcceptedUser />} />
      <Route path="/changepassword" element={<ChangePassword />} />
      <Route path="/myprofile" element={<Myprofile />} />
      <Route path="/viewcandidateapplications" element={<ViewCandidateApplications />} />
      <Route path="/viewwardcampaigns" element={<ViewWardCampaigns />} />
      <Route path="/verifyvote" element={<VerifyVoting/>} />
      <Route path="/winners" element={<Winners/>} />
      <Route path="/agentdash" element={<AgentDash/>} />
      <Route path="/home" element={<Home/>} />
      


    </Routes>

  )
}

export default AgentRoutes