import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaBuilding,
  FaMoneyBill,
  FaBookmark,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./FeaturedJobs.css";

function FeaturedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  const jobs = [
    {
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "₹12 LPA",
      type: "Full Time",
      experience: "2+ Years",
      logo: "🟦",
    },
    {
      title: "UI/UX Designer",
      company: "Zoho",
      location: "Chennai",
      salary: "₹8 LPA",
      type: "Internship",
      experience: "Freshers",
      logo: "🟧",
    },
    {
      title: "AI Engineer",
      company: "Microsoft",
      location: "Hyderabad",
      salary: "₹18 LPA",
      type: "Full Time",
      experience: "3+ Years",
      logo: "🟩",
    },
  ];

  const handleSaveJob = (index) => {
    if (savedJobs.includes(index)) {
      setSavedJobs(savedJobs.filter((id) => id !== index));
      toast.info("Job removed from Saved Jobs");
    } else {
      setSavedJobs([...savedJobs, index]);
      toast.success("Job saved successfully!");
    }
  };

  return (
    <section className="featured-jobs">
      <h2>Featured Jobs</h2>

      <div className="job-container">
        {jobs.map((job, index) => (
          <div className="job-card" key={index}>
            <div className="company-logo">{job.logo}</div>

            <FaBookmark
              className={`bookmark ${
                savedJobs.includes(index) ? "saved" : ""
              }`}
              onClick={() => handleSaveJob(index)}
            />

            <h3>{job.title}</h3>

            <p>
              <FaBuilding /> {job.company}
            </p>

            <p>
              <FaMapMarkerAlt /> {job.location}
            </p>

            <p>
              <FaMoneyBill /> {job.salary}
            </p>

            <p>⏰ {job.type}</p>

            <p>⭐ {job.experience}</p>

            <Link to={`/apply/${index}`}>
              <button>Apply Now</button>
            </Link>
          </div>
        ))}
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </section>
  );
}

export default FeaturedJobs;