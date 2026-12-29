
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";
function Hero() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const skills = ["React", "MERN", "Python", "Java", "AI"];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate("/jobs");
    }
  };

  const handleSkillClick = (skill) => {
    navigate(`/jobs?search=${encodeURIComponent(skill)}`);
  };

  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Find Your Dream Job</h1>

        <p>
          Discover thousands of opportunities from top companies
          and build your career with confidence.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search jobs, companies, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>

        <button
          className="explore-btn"
          onClick={() => navigate("/jobs")}
        >
          Explore Jobs
        </button>

        <div className="skills">
          {skills.map((skill) => (
            <button
              className="skill-btn"
              key={skill}
              onClick={() => handleSkillClick(skill)}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700"
          alt="Professionals finding jobs"
        />
      </div>
    </section>
  );
}

export default Hero;
