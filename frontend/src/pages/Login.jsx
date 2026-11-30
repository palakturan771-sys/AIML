
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://aiml-r73q.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // Store login information
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("auth-changed"));
      // Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="login-brand">
          <Activity size={30} />
          <span>BreastCare <b>AI</b></span>
        </div>

        <div className="login-welcome">
          <span className="login-tag">WELCOME BACK</span>

          <h1>
            Your journey towards
            <span> awareness starts here.</span>
          </h1>

          <p>
            Sign in to explore the BreastCare AI educational
            platform and its machine learning features.
          </p>

          <div className="login-benefits">
            <div>
              <ShieldCheck size={21} />
              <span>Responsible AI technology</span>
            </div>
            <div>
              <Activity size={21} />
              <span>Educational classification insights</span>
            </div>
          </div>
        </div>

        <p className="login-left-footer">
          BreastCare AI · Educational Project
        </p>
      </div>

      <div className="login-right">
        <div className="login-card">

          <div className="login-card-icon">
            <Lock size={27} />
          </div>

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>
            <div className="login-input">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>
            <div className="login-input">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <p className="signup-prompt">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Login;
