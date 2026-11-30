import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function RegisterAccount() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        {
          name,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Registration Successful:", response.data);

      // Registration successful → go to Login
      navigate("/login");

    } catch (error) {
      console.log("Registration Error:", error);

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

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Create your account to get started
        </p>

        <form onSubmit={handleRegister}>

          {/* Name */}
          <div className="input-group">

            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />

          </div>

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

          {/* Register */}
          <button
            type="submit"
            disabled={loading}
            className="primary-button"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Navigation */}
        <div className="auth-switch">

          <span>Already have an account?</span>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-button"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default RegisterAccount;