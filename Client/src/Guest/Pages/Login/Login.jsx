import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

const API = "http://localhost:5000/login";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!email.trim()) return alert("Enter email");
    if (!password.trim()) return alert("Enter password");

    try {
      setLoading(true);
      const res = await axios.post(API, {
        email: email.trim(),
        password: password.trim(),
      });

      const { role, id, message } = res.data;
      alert(message || "Login success");

      if (role === "admin") {
        sessionStorage.setItem("aid", id);
        navigate("/admin/home");
      } else if (role === "user") {
        sessionStorage.setItem("uid", id);
        navigate("/user/userdash");
      } else if (role === "electionagent") {
        sessionStorage.setItem("eid", id);
        navigate("/agent/home");
      } else {
        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <h3>Welcome Back</h3>
          <p>Login to your <span>Votegram</span> account</p>
        </div>

        <form className={styles.form} onSubmit={handleLogin}>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. name@india.gov.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.loginBtn} disabled={loading}>
            {loading ? "Verifying Credentials..." : "Login to Dashboard"}
          </button>
        </form>
        
        <p className={styles.footerText}>
          Authorized access only. All sessions are logged for security.
        </p>
      </div>
    </div>
  );
};

export default Login;