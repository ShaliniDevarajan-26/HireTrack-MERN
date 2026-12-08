import "./RecentJobs.css";
import { FaBuilding, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
function RecentJobs() {
  const recentJobs = [
    {
      title: "Backend Developer",
      company: "Amazon",
      location: "Coimbatore",
      posted: "2 hours ago",
    },
    {
      title: "Data Analyst",
      company: "Infosys",
      location: "Chennai",
      posted: "Yesterday",
    },
    {
      title: "React Developer",
      company: "Wipro",
      location: "Bangalore",
      posted: "3 days ago",
    },
  ];

  return (
    <section className="recent-jobs">
      <h2>Recent Jobs</h2>

      <div className="recent-job-container">
        {recentJobs.map((job, index) => (
          <div className="recent-job-card" key={index}>
            <h3>{job.title}</h3>

            <p>
              <FaBuilding /> {job.company}
            </p>

            <p>
              <FaMapMarkerAlt /> {job.location}
            </p>

            <p>
              <FaClock /> Posted: {job.posted}
            </p>
            <Link to={`/job/${index}`}>
  <button>View Details</button>
</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentJobs;