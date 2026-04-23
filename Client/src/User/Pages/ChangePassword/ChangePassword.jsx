import React, { useState } from "react";
import axios from "axios";
import style from './ChangePassword.module.css'

const API = "http://localhost:5000";

const ChangePassword = () => {
  const uid = sessionStorage.getItem("uid");

  const [oldpass, setOldpass] = useState("");
  const [newpass, setNewpass] = useState("");
  const [confirmpass, setConfirmpass] = useState("");
  const [loading, setLoading] = useState(false);

  const changePassword = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!uid) return alert("Please login");
    if (!oldpass.trim()) return alert("Enter old password");
    if (!newpass.trim()) return alert("Enter new password");
    if (newpass.trim().length < 3) return alert("New password too short");
    if (newpass !== confirmpass) return alert("Password not matching");

    try {
      setLoading(true);

      const res = await axios.put(`${API}/user/changepassword/${uid}`, {
        oldpass: oldpass.trim(),
        newpass: newpass.trim(),
      });

      alert(res.data.message || "Password changed");

      setOldpass("");
      setNewpass("");
      setConfirmpass("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!uid) return <div>Please login</div>;

  return (
    <div style={{ padding: 20 }}>
      <h3>Change Password</h3>

      <form onSubmit={changePassword}>
        <table border="1" cellPadding="8">
          <tbody>
            <tr>
              <td>Old Password</td>
              <td>
                <input
                  type="password"
                  value={oldpass}
                  onChange={(e) => setOldpass(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>New Password</td>
              <td>
                <input
                  type="password"
                  value={newpass}
                  onChange={(e) => setNewpass(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Confirm Password</td>
              <td>
                <input
                  type="password"
                  value={confirmpass}
                  onChange={(e) => setConfirmpass(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td colSpan="2" align="center">
                <button type="submit" disabled={loading}>
                  {loading ? "Updating..." : "Change Password"}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default ChangePassword;