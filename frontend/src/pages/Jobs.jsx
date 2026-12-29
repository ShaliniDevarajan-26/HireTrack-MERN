import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../services/api";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";
  const selectedCompany = searchParams.get("company") || "";
  const urlSearch = searchParams.get("search") || "";

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [activeSearch, setActiveSearch] = useState(urlSearch);

  // Sync search when URL changes
  useEffect(() => {
    setSearchInput(urlSearch);
    setActiveSearch(urlSearch);
  }, [urlSearch]);

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");

        const data = response.data;

        const jobData = Array.isArray(data)
          ? data
          : Array.isArray(data.jobs)
          ? data.jobs
          : [];

        setJobs(jobData);

        console.log("Jobs loaded:", jobData);
      } catch (err) {
        console.error("Jobs Fetch Error:", err);
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Search submit
  const handleSearch = (e) => {
    e.preventDefault();

    const value = searchInput.trim();

    setActiveSearch(value);

    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchInput("");
    setActiveSearch("");
    setSearchParams({});
  };

  // Category keywords
  const categoryKeywords = {
    "Software Development": [
      "software",
      "developer",
      "development",
      "programming",
      "full stack",
      "frontend",
      "backend",
      "java",
      "react",
      "mern",
      "web development",
    ],

    "UI/UX Design": [
      "ui",
      "ux",
      "design",
      "designer",
      "figma",
    ],

    "Artificial Intelligence": [
      "artificial intelligence",
      "machine learning",
      "ai engineer",
      "ai",
      "ml",
    ],

    "Data Science": [
      "data science",
      "data analyst",
      "analytics",
    ],

    "Cloud Computing": [
      "cloud",
      "aws",
      "azure",
      "devops",
    ],

    "Cyber Security": [
      "cyber security",
      "security",
      "penetration testing",
    ],
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const title = String(job.title || "").toLowerCase();
    const company = String(job.company || "").toLowerCase();
    const description = String(job.description || "").toLowerCase();
    const location = String(job.location || "").toLowerCase();
    const jobType = String(job.jobType || "").toLowerCase();

    const skills = Array.isArray(job.skills)
      ? job.skills.join(" ").toLowerCase()
      : String(job.skills || "").toLowerCase();

    const salary = String(job.salary || "").toLowerCase();

    const jobText = [
      title,
      company,
      description,
      location,
      jobType,
      skills,
      salary,
    ].join(" ");

    // Search filter
    const searchTerm = activeSearch.toLowerCase().trim();

    const searchMatch =
      searchTerm === "" ||
      jobText.includes(searchTerm);

    // Company filter
    const companyMatch =
      selectedCompany === "" ||
      company.includes(selectedCompany.toLowerCase());

    // Category filter
    const keywords = categoryKeywords[selectedCategory];

    const categoryMatch =
      selectedCategory === "" ||
      !keywords ||
      keywords.some((keyword) =>
        jobText.includes(keyword.toLowerCase())
      );

    return searchMatch && companyMatch && categoryMatch;
  });

  if (loading) {
    return (
      <div className="jobs-page">
        <h2>Loading jobs...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="jobs-page">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="jobs-page">
      <h1>
        {selectedCompany
          ? `${selectedCompany} Jobs`
          : selectedCategory
          ? `${selectedCategory} Jobs`
          : activeSearch
          ? `Search Results for "${activeSearch}"`
          : "Explore Jobs"}
      </h1>

      <form
        className="jobs-search-box"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search jobs, companies, or skills..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        <button type="submit">
          Search
        </button>
      </form>

      <p className="jobs-count">
        {filteredJobs.length} Jobs Found
      </p>

      {(activeSearch || selectedCompany || selectedCategory) && (
        <button
          type="button"
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      )}

      {filteredJobs.length === 0 ? (
        <p className="no-jobs">
          No matching jobs available currently.
        </p>
      ) : (
        <div className="jobs-container">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h2>{job.title}</h2>

              <p>🏢 {job.company}</p>
              <p>📍 {job.location}</p>
              <p>💰 {job.salary || "Not specified"}</p>
              <p>💼 {job.jobType || "Full-time"}</p>

              <Link to={`/job/${job._id}`}>
                <button type="button">
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Jobs;