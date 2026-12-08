
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");
        setJobs(response.data);
      } catch (err) {
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <div className="jobs-page"><h2>Loading jobs...</h2></div>;
  }

  if (error) {
    return <div className="jobs-page"><h2>{error}</h2></div>;
  }

  return (
    <div className="jobs-page">

      <h1>Explore Jobs</h1>

      {jobs.length === 0 ? (
        <p>No jobs available currently. Please check back later.</p>
      ) : (
        <div className="jobs-container">

          {jobs.map((job) => (
            <div className="job-card" key={job._id}>

              <h2>{job.title}</h2>

              <p>🏢 {job.company}</p>
              <p>📍 {job.location}</p>
              <p>💰 {job.salary || "Not specified"}</p>
              <p>💼 {job.jobType}</p>

              <Link to={`/job/${job._id}`}>
                <button>View Details</button>
              </Link>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Jobs;
