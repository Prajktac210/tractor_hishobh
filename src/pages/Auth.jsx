
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { loginOwner, registerOwner } from "../services/api";

function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    ownerName: "",
    mobileNumber: "",
    village: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      let response;

      if (isLogin) {
        response = await loginOwner({
          mobileNumber: formData.mobileNumber,
          password: formData.password
        });
      } else {
        response = await registerOwner({
          ownerName: formData.ownerName,
          mobileNumber: formData.mobileNumber,
          village: formData.village,
          email: formData.email,
          password: formData.password
        });
      }

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      setSuccess(response.message);

      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 1000);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-brand">
          <span>🚜</span>
          <h2>Tractor Hishob</h2>
        </div>

        <div className="auth-content">
          <h1>Manage Your Tractor Business Smarter.</h1>
          <p>
            Manage tractors, farmers, work records, payments
            and expenses — all in one place.
          </p>

          <div className="auth-feature">✓ Easy Business Management</div>
          <div className="auth-feature">✓ Track Payments & Pending Amounts</div>
          <div className="auth-feature">✓ Separate Owner Account</div>
        </div>

        <p className="auth-copyright">
          © 2026 Tractor Hishob Management System
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <div className="auth-tabs">
            <button
              type="button"
              className={isLogin ? "selected" : ""}
              onClick={() => {
                setIsLogin(true);
                setError("");
                setSuccess("");
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={!isLogin ? "selected" : ""}
              onClick={() => {
                setIsLogin(false);
                setError("");
                setSuccess("");
              }}
            >
              Register
            </button>
          </div>

          <h2>{isLogin ? "Welcome Back!" : "Create Your Account"}</h2>

          <p className="auth-subtitle">
            {isLogin
              ? "Login to manage your tractor business."
              : "Register as a new tractor owner."}
          </p>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <>
                <label>Owner Full Name</label>
                <input
                  type="text"
                  name="ownerName"
                  placeholder="Enter your full name"
                  value={formData.ownerName}
                  onChange={handleChange}
                  required
                />

                <label>Village / City</label>
                <input
                  type="text"
                  name="village"
                  placeholder="Enter your village or city"
                  value={formData.village}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobileNumber"
              placeholder="Enter 10 digit mobile number"
              pattern="[0-9]{10}"
              maxLength="10"
              value={formData.mobileNumber}
              onChange={handleChange}
              required
            />

            {!isLogin && (
              <>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              minLength="8"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {!isLogin && (
              <>
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  minLength="8"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Login to Dashboard"
                  : "Create Account"}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
              }}
            >
              {isLogin ? " Register" : " Login"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Auth;
