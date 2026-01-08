import { useState } from "react";
import "./omni.css";

function AuthForm() {
const [isLogin, setIsLogin] = useState(true);

const [loginData, setLoginData] = useState({ username: "", password: "" });
const [loginErrors, setLoginErrors] = useState({});

const [signupData, setSignupData] = useState({
username: "",
email: "",
password: "",
address: "",
contact: "",
});
const [signupErrors, setSignupErrors] = useState({});

const handleLoginSubmit = (e) => {
e.preventDefault();
let errors = {};
if (!loginData.username.trim()) errors.username = "Username is required";
if (!loginData.password.trim()) errors.password = "Password is required";


setLoginErrors(errors);

if (Object.keys(errors).length === 0) {
  console.log("Login data:", loginData);
}


};

const handleSignupSubmit = (e) => {
e.preventDefault();
let errors = {};
if (!signupData.username.trim()) errors.username = "Username is required";
if (!signupData.email.trim()) errors.email = "Email is required";
if (!signupData.password.trim()) errors.password = "Password is required";
if (!signupData.address.trim()) errors.address = "Address is required";
if (!signupData.contact.trim()) errors.contact = "Contact number is required";


setSignupErrors(errors);

if (Object.keys(errors).length === 0) {
  console.log("Signup data:", signupData);
}


};

return ( <section className="auth-wrapper"> <div className="auth-phone-screen">

    {/* STATUS BAR */}
    <div className="auth-status-bar">
      <span>9:41</span>
      <div className="auth-icons">
        <img src="/signal.png" alt="signal" />
        <img src="/wifi.png" alt="wifi" />
        <img src="/battery.png" alt="battery" />
      </div>
    </div>

    {/* LOGO */}
    <img className="auth-logo" src="/omniLogo.PNG" alt="logo" />

    {/* Toggle Buttons */}
    <div className="auth-toggle-box">
      <button
        className={`auth-toggle-btn ${isLogin ? "active" : ""}`}
        onClick={() => setIsLogin(true)}
      >
        Login
      </button>
      <button
        className={`auth-toggle-btn ${!isLogin ? "active" : ""}`}
        onClick={() => setIsLogin(false)}
      >
        Sign Up
      </button>
    </div>

    {/* Login Form */}
    {isLogin ? (
      <form className="auth-glass-card" onSubmit={handleLoginSubmit}>
        <div className="auth-input-group">
          <label>Username:</label>
          <input
            type="text"
            className={`auth-input ${loginErrors.username ? "auth-input-error" : ""}`}
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
          />
          {loginErrors.username && (
            <span className="auth-error">{loginErrors.username}</span>
          )}
        </div>

        <div className="auth-input-group">
          <label>Password:</label>
          <input
            type="password"
            className={`auth-input ${loginErrors.password ? "auth-input-error" : ""}`}
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />
          {loginErrors.password && (
            <span className="auth-error">{loginErrors.password}</span>
          )}
        </div>

        <button type="submit" className="auth-login-submit">
          Login
        </button>
        <p className="auth-forgot-pass">Forgot Password?</p>
      </form>
    ) : (
      <form className="auth-glass-card" onSubmit={handleSignupSubmit}>
        {["username", "email", "password", "address", "contact"].map((field) => (
          <div className="auth-input-group" key={field}>
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
            <input
              type={field === "email" ? "email" : field === "password" ? "password" : "text"}
              className={`auth-input ${signupErrors[field] ? "auth-input-error" : ""}`}
              value={signupData[field]}
              onChange={(e) =>
                setSignupData({ ...signupData, [field]: e.target.value })
              }
            />
            {signupErrors[field] && (
              <span className="auth-error">{signupErrors[field]}</span>
            )}
          </div>
        ))}

        <button type="submit" className="auth-login-submit">
          Sign Up
        </button>
      </form>
    )}
  </div>
</section>


);
}

export default AuthForm;
