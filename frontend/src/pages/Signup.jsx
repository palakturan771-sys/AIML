
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import "./Signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://aiml-r73q.onrender.com/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      setSuccess("Account created successfully! You can now sign in.");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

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
    <div className="signup-page">

      <div className="signup-left">
        <div className="signup-brand">
          <Activity size={30} />
          <span>BreastCare <b>AI</b></span>
        </div>

        <div className="signup-welcome">
          <span className="signup-tag">JOIN BREASTCARE AI</span>

          <h1>
            Start exploring
            <span> AI-powered awareness.</span>
          </h1>

          <p>
            Create your account and explore an educational
            platform demonstrating machine learning in
            breast cell classification.
          </p>

          <div className="signup-benefit">
            <ShieldCheck size={22} />
            <span>Designed for responsible AI education</span>
          </div>
        </div>

        <p className="signup-left-footer">
          BreastCare AI · Educational Project
        </p>
      </div>

      <div className="signup-right">
        <div className="signup-card">

          <div className="signup-card-icon">
            <User size={27} />
          </div>

          <h2>Create Account</h2>
          <p className="signup-subtitle">
            Enter your details to get started.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <div className="signup-input">
              <User size={19} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <label>Email Address</label>
            <div className="signup-input">
              <Mail size={19} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <label>Password</label>
            <div className="signup-input">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Minimum 8 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <label>Confirm Password</label>
            <div className="signup-input">
              <Lock size={19} />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {error && <p className="signup-error">{error}</p>}
            {success && <p className="signup-success">{success}</p>}

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="signup-divider">
            <span>OR</span>
          </div>

          <p className="login-prompt">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </p>

          <Link to="/" className="signup-back-home">
            ← Back to Home
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Signup;
