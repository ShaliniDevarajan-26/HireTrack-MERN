import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaUserTie,
  FaUser,
  FaSignInAlt,
} from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <h2 className="logo">JobBoard ATS</h2>

      <div className="nav-links">

        <Link to="/home">
          <FaHome /> Home
        </Link>

        <Link to="/jobs">
          <FaBriefcase /> Jobs
        </Link>

        <Link to="/recruiter">
          <FaUserTie /> Recruiter
        </Link>

        <Link to="/applicant">
          <FaUser /> Applicant
        </Link>

        <Link to="/">
          <FaSignInAlt /> Login
        </Link>

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/");
          }}
        >
          <FaSignInAlt /> Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;