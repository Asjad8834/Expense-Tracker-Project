import "../styles/Login.css";

function LoginSuccess({ name, email, onBack }) {

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Login Successful</h1>

        <p className="auth-subtitle">
          Welcome, {name}
        </p>

        <p className="success-email">
          {email}
        </p>

        <button
          onClick={onBack}
          className="primary-button"
        >
          Back to Login
        </button>

      </div>

    </div>
  );
}

export default LoginSuccess;
