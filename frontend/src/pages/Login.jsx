
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  // Email & Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      const data = response.data;

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/home");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Server connection failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async (credentialResponse) => {
    console.log("GOOGLE BUTTON SUCCESS");
    console.log("Google Credential Received:", !!credentialResponse?.credential);

    setError("");
    setLoading(true);

    try {
      console.log("Calling Backend Google Login API...");
      console.log("API URL:", API.defaults.baseURL + "/auth/google");

      const response = await API.post("/auth/google", {
        credential: credentialResponse.credential,
      });

      console.log("Google Backend Response:", response.data);

      const data = response.data;

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/home");
    } catch (err) {
      console.error("GOOGLE LOGIN ERROR:", err);
      console.error("STATUS:", err.response?.status);
      console.error("BACKEND RESPONSE:", err.response?.data);

      setError(
        err.response?.data?.message ||
        `Google Login Error: ${err.response?.status || err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <h1>Find Your Dream Job</h1>

        <p>
          Connect with top companies and discover opportunities
          that match your skills.
        </p>

        <div className="login-features">
          <div>✓ Discover thousands of job opportunities</div>
          <div>✓ Apply to jobs easily</div>
          <div>✓ Build your professional career</div>
        </div>
      </div>

      <div className="login-box">
        <h2>Welcome Back</h2>

        <p className="login-subtitle">
          Login to continue to your account
        </p>

        <form onSubmit={handleLogin}>
          <div className="input-box">
            <FaUser />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box password-input">
            <FaLock />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {error && (
            <div className="login-error">
              ❌ {error}
            </div>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="divider">
          <span></span>
          <p>OR</p>
          <span></span>
        </div>

        <div className="google-login-container">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => {
              console.error("GOOGLE BUTTON ERROR");
              setError("Google Sign-In failed. Please try again.");
            }}
            theme="outline"
            size="large"
            text="continue_with"
            shape="rectangular"
            width="300"
          />
        </div>

        <p className="signup-text">
          Don't have an account?{" "}
          <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
