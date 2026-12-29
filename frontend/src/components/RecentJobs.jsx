
import { useEffect, useState } from "react";
import "./RecentJobs.css";
import { FaBuilding, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import API from "../services/api";

function RecentJobs() {
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentJobs = async () => {
      try {
        const response = await API.get("/jobs");
        setRecentJobs(response.data.slice(0, 3));
      } catch (error) {
        console.error("Failed to load recent jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentJobs();
  }, []);

  return (
    <section className="recent-jobs">
      <h2>Recent Jobs</h2>

      {loading ? (
        <p>Loading recent jobs...</p>
      ) : recentJobs.length === 0 ? (
        <p>No recent jobs available.</p>
      ) : (
        <div className="recent-job-container">
          {recentJobs.map((job) => (
            <div className="recent-job-card" key={job._id}>
              <h3>{job.title}</h3>

              <p>
                <FaBuilding /> {job.company}
              </p>

              <p>
                <FaMapMarkerAlt /> {job.location}
              </p>

              <p>
                <FaClock /> Posted:{" "}
                {job.createdAt
                  ? new Date(job.createdAt).toLocaleDateString()
                  : "Recently"}
              </p>

              <Link to={`/job/${job._id}`}>
                <button>View Details</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentJobs;
