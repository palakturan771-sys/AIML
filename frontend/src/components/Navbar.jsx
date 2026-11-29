
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, Menu, LogOut, LayoutDashboard } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("auth-changed", updateLoginStatus);

    return () => {
      window.removeEventListener("auth-changed", updateLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-changed"));
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <Activity size={28} />
        <span>BreastCare <b>AI</b></span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/#features">Features</Link>
        <Link to="/prediction">AI Prediction</Link>
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <>
            <Link to="/dashboard" className="nav-login">
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <button
              type="button"
              className="nav-signup"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">
              Login
            </Link>

            <Link to="/signup" className="nav-signup">
              Get Started
            </Link>
          </>
        )}
      </div>

      <Menu className="mobile-menu" />
    </nav>
  );
}

export default Navbar;
