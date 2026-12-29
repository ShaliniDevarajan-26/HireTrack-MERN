
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaBuilding,
  FaMoneyBill,
  FaBookmark,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../services/api";
import "./FeaturedJobs.css";

function FeaturedJobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");
        setJobs(response.data.slice(0, 3));
      } catch (error) {
        toast.error("Unable to load featured jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter((id) => id !== jobId));
      toast.info("Job removed from Saved Jobs");
    } else {
      setSavedJobs([...savedJobs, jobId]);
      toast.success("Job saved successfully!");
    }
  };

  return (
    <section className="featured-jobs">
      <h2>Featured Jobs</h2>

      {loading ? (
        <p>Loading featured jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs available currently.</p>
      ) : (
        <div className="job-container">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <div className="company-logo">
                {job.company?.charAt(0).toUpperCase() || "J"}
              </div>

              <FaBookmark
                className={`bookmark ${
                  savedJobs.includes(job._id) ? "saved" : ""
                }`}
                onClick={() => handleSaveJob(job._id)}
              />

              <h3>{job.title}</h3>

              <p>
                <FaBuilding /> {job.company}
              </p>

              <p>
                <FaMapMarkerAlt /> {job.location}
              </p>

              <p>
                <FaMoneyBill /> {job.salary || "Not specified"}
              </p>

              <p>⏰ {job.jobType || "Full-time"}</p>

              <Link to={`/apply/${job._id}`}>
                <button>Apply Now</button>
              </Link>
            </div>
          ))}
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </section>
  );
}

export default FeaturedJobs;
