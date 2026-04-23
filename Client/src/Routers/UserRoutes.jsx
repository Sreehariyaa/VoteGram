import React from "react";
import { Route, Routes } from "react-router";
import Myprofile from "../User/Pages/Myprofile/Myprofile";
import ChangePassword from "../ElectionAgent/Pages/ChangePassword/ChangePassword";
import UserCampaign from "../User/Pages/UserCampaign/UserCampaign";
import ViewElection from "../User/Pages/ViewElection/ViewElection";
import ViewWardCampaigns from "../User/Pages/ViewWardCampaigns/ViewWardCampaigns";
import Complaint from "../User/Pages/Complaint/Complaint";
import Feedback from "../User/Pages/Feedback/Feedback";
import Election from "../User/Pages/Election/Election";
import ElectionSign from "../User/Pages/ElectionSign/ElectionSign";
import Winners from "../User/Pages/Winners/Winners";
import ViewMyApplications from "../User/Pages/ViewApplication/ViewApplication";
import UserDash from "../User/Pages/UserDash/UserDash";
import Home from "../User/Pages/Home/Home";
import EditProfile from "../User/Pages/EditProfile/EditProfile";

const UserRoutes = ()=>{
return(
<Routes>
  <Route path="myprofile" element={<Myprofile />}  ></Route>
  <Route path="changepassword" element={<ChangePassword />}  ></Route>
  <Route path="editprofile" element={<EditProfile />}  ></Route>
  <Route path="mycampaigns" element={<UserCampaign />}  ></Route>
  <Route path="myelections" element={<ViewElection />}  ></Route>
  <Route path="mywardcampaigns" element={<ViewWardCampaigns />}  ></Route>
  <Route path="complaint" element={<Complaint />}  ></Route>
  <Route path="feedback" element={<Feedback />}  ></Route>
  <Route path="election" element={<Election />}  ></Route>
  {/* <Route path="viewcandidate" element={<ViewCandidate />}  ></Route> */}
  <Route path="myapplication" element={<ViewMyApplications />}  ></Route>
  <Route path="electionsign/:electionId" element={<ElectionSign />} ></Route>
  <Route path="winners" element={<Winners />} ></Route>
  <Route path="userdash" element={<UserDash />} ></Route>
  <Route path="home" element={<Home />} ></Route>

  </Routes>
)

}
export default UserRoutes
