import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import "./omni.css";

function OmniLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-wrapper">
      <img className="auth-logo" src="/omniLogo.PNG" alt="OmniCart Logo" />

      <div className="auth-toggle-box">
        <button className="auth-toggle-btn active">Login</button>
        <button className="auth-toggle-btn" onClick={() => navigate("/signup")}>Sign up</button>
      </div>

      <div className="auth-glass-card">
        <input 
          type="email" 
          className="auth-input" 
          placeholder="User name:" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />

        <input 
          type="password" 
          className="auth-input" 
          placeholder="Password:"
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />

        <button className="auth-login-submit" onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="auth-footer">
          <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" className="social-icon" />
          <img src="https://cdn-icons-png.flaticon.com/512/5968/5968764.png" alt="Facebook" className="social-icon" />
          <span className="forgot-link" onClick={() => navigate("/forgot-password")}>Forgot Password?</span>
        </div>
      </div>
    </section>
  );
}

export default OmniLogin;