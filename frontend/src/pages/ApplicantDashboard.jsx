
import { useEffect, useState } from "react";
import API from "../services/api";
import "./ApplicantDashboard.css";

function ApplicantDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/applications/my");

      setApplications(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return (status || "Applied")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Resume URL Fix
  const getResumeUrl = (resume) => {
    if (!resume) return "";

    // Cloudinary or other full URL
    if (
      resume.startsWith("http://") ||
      resume.startsWith("https://")
    ) {
      return resume;
    }

    // Local backend resume path
    const backendUrl = (
      import.meta.env.VITE_API_URL ||
      "http://localhost:5000/api"
    ).replace(/\/api\/?$/, "");

    return `${backendUrl}/${resume.replace(/^\/+/, "")}`;
  };

  return (
    <div className="applicant-dashboard">
      <h1>Applicant Dashboard</h1>

      <div className="profile-card">
        <h2>Applicant Profile</h2>
        <p>💻 Welcome to your Applicant Dashboard!</p>
        <p>Track your job applications and their status here.</p>
      </div>

      <h2>Applied Jobs</h2>

      {loading ? (
        <p>Loading your applications...</p>
      ) : error ? (
        <div>
          <p>{error}</p>
          <button onClick={fetchApplications}>
            Try Again
          </button>
        </div>
      ) : applications.length === 0 ? (
        <div className="no-applications">
          <h3>No Applications Yet</h3>
          <p>You haven't applied for any jobs yet.</p>
        </div>
      ) : (
        <div className="application-container">
          {applications.map((app) => (
            <div
              className="application-card"
              key={app._id}
            >
              <h3>
                {app.job?.title || "Job Title Unavailable"}
              </h3>

              <p>
                🏢 {app.job?.company || "Company Not Available"}
              </p>

              <p>
                📍 {app.job?.location || "Location Not Available"}
              </p>

              <p>
                💰 {app.job?.salary || "Salary Not Specified"}
              </p>

              <p>
                📅 Applied Date: {formatDate(app.createdAt)}
              </p>

              <p>
                Status:{" "}
                <span className={`status ${getStatusClass(app.status)}`}>
                  {app.status || "Applied"}
                </span>
              </p>

              
{app.resume ? (
  <>
    <a
      href={getResumeUrl(app.resume)}
      target="_blank"
      rel="noopener noreferrer"
      className="view-resume-btn"
    >
      📄 View Resume
    </a>

    <p>Resume Path: {app.resume}</p>
  </>
) : (
  <p>Resume not available</p>
)}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ApplicantDashboard;
