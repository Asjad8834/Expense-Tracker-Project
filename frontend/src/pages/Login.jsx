import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Login Successful:", response.data);

      // Login successful → Dashboard
      navigate("/dashboard");

    } catch (error) {
      console.log("Login error:", error);

      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Unable to connect to the Internet");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Login</h1>

        <p className="auth-subtitle">
          Login to your account
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

          </div>

          {/* Password */}
          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />

          </div>

          {/* Error */}
          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {/* Login */}
          <button
            type="submit"
            disabled={loading}
            className="primary-button"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Register Navigation */}
        <div className="auth-switch">

          <span>Don't have an account?</span>

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-button"
          >
            Create one
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;