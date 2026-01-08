import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./omni.css";

function OmniSignup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "", email: "", password: "", address: "", contact: ""
  });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSignup = () => {
    if (!form.username || !form.email || !form.password || !form.address || !form.contact) {
      alert("Please fill all fields");
      return;
    }
    navigate("/home");
  };

  return (
    <section className="auth-wrapper">
      <img className="auth-logo" src="/omniLogo.PNG" alt="OmniCart Logo" />

      <div className="auth-toggle-box">
        <button className="auth-toggle-btn" onClick={() => navigate("/")}>Login</button>
        <button className="auth-toggle-btn active">Sign up</button>
      </div>

      <div className="auth-glass-card">
        <div className="signup-grid">
          <input type="text" name="username" className="auth-input" placeholder="User name:" value={form.username} onChange={handleChange} />
          <input type="text" name="address" className="auth-input" placeholder="Address:" value={form.address} onChange={handleChange} />
        </div>

        <div className="signup-grid">
          <input type="email" name="email" className="auth-input" placeholder="Email:" value={form.email} onChange={handleChange} />
          <input type="text" name="contact" className="auth-input" placeholder="Contact:" value={form.contact} onChange={handleChange} />
        </div>

        <input type="password" name="password" className="auth-input" placeholder="Password:" value={form.password} onChange={handleChange} />

        <button className="auth-login-submit" onClick={handleSignup}>
          Sign up
        </button>

        <div className="auth-footer">
          <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" className="social-icon" />
          <img src="https://cdn-icons-png.flaticon.com/512/5968/5968764.png" alt="Facebook" className="social-icon" />
        </div>
      </div>
    </section>
  );
}

export default OmniSignup;