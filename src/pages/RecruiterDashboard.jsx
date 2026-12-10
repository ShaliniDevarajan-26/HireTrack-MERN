
import { useEffect, useState } from "react";
import API from "../services/api";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [applicantLoading, setApplicantLoading] = useState(false);
  const [applicantError, setApplicantError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    skills: ""
  });

  // Generate correct resume URL
  const getResumeUrl = (resume) => {
    if (!resume) return "";

    if (resume.startsWith("http")) {
      return resume;
    }

    const backendUrl = (
      API.defaults.baseURL || "http://localhost:5000/api"
    ).replace(/\/api\/?$/, "");

    return `${backendUrl}${resume.startsWith("/") ? resume : `/${resume}`}`;
  };

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);

      const response = await API.get("/jobs");
      const data = response.data;

      setJobs(Array.isArray(data) ? data : data.jobs || []);
    } catch (error) {
      setMessage("Unable to load jobs. Please login and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Post new job
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await API.post("/jobs", {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      });

      setMessage("Job posted successfully!");

      setFormData({
        title: "",
        company: "",
        description: "",
        location: "",
        salary: "",
        jobType: "Full-time",
        skills: ""
      });

      setShowForm(false);
      await fetchJobs();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to post job. Please check your login."
      );
    }
  };

  // Fetch applicants for selected job
  const fetchApplicants = async (job) => {
    setSelectedJob(job);
    setApplicants([]);
    setApplicantError("");
    setApplicantLoading(true);

    try {
      const response = await API.get(
        `/applications/job/${job._id}`
      );

      setApplicants(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (error) {
      setApplicantError(
        error.response?.data?.message ||
        "Unable to load applicants."
      );
    } finally {
      setApplicantLoading(false);
    }
  };

  // Update applicant status
  const handleStatusChange = async (applicationId, status) => {
    try {
      await API.put(`/applications/${applicationId}/status`, {
        status
      });

      setApplicants((previous) =>
        previous.map((app) =>
          app._id === applicationId
            ? { ...app, status }
            : app
        )
      );

      setMessage("Application status updated successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to update application status."
      );
    }
  };

  const totalApplicants = applicants.length;

  return (
    <div className="recruiter-dashboard">

      <h1>Recruiter Dashboard</h1>

      <button
        className="post-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Cancel" : "+ Post New Job"}
      </button>

      {message && <p>{message}</p>}

      {showForm && (
        <form onSubmit={handleSubmit} className="job-post-form">

          <h2>Post a New Job</h2>

          <input
            name="title"
            placeholder="Job Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Job Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            name="salary"
            placeholder="Salary (Example: ₹8 LPA)"
            value={formData.salary}
            onChange={handleChange}
          />

          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>

          <input
            name="skills"
            placeholder="Skills (Example: React, Java, MongoDB)"
            value={formData.skills}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Job Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Job</button>

        </form>
      )}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>{jobs.length}</h2>
          <p>Total Jobs Posted</p>
        </div>

        <div className="dashboard-card">
          <h2>{jobs.length}</h2>
          <p>Jobs Listed</p>
        </div>

        <div className="dashboard-card">
          <h2>{totalApplicants}</h2>
          <p>Applicants Loaded</p>
        </div>

      </div>

      <h2>Recent Jobs</h2>

      {loading ? (
        <p>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs posted yet. Click Post New Job to begin.</p>
      ) : (
        <div className="posted-jobs">

          {jobs.map((job) => (
            <div className="posted-card" key={job._id}>

              <h3>{job.title}</h3>

              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Salary: {job.salary || "Not specified"}</p>
              <p>Job Type: {job.jobType}</p>

              <button
                type="button"
                onClick={() => fetchApplicants(job)}
              >
                View Applicants
              </button>

            </div>
          ))}

        </div>
      )}

      {selectedJob && (
        <div className="applicants-section">

          <h2>Applicants – {selectedJob.title}</h2>

          <button
            type="button"
            onClick={() => {
              setSelectedJob(null);
              setApplicants([]);
            }}
          >
            Close Applicants
          </button>

          {applicantLoading ? (
            <p>Loading applicants...</p>
          ) : applicantError ? (
            <p>{applicantError}</p>
          ) : applicants.length === 0 ? (
            <p>No applicants have applied for this job yet.</p>
          ) : (
            <div className="posted-jobs">

              {applicants.map((app) => (
                <div className="posted-card" key={app._id}>

                  <h3>
                    {app.applicant?.name || "Applicant"}
                  </h3>

                  <p>
                    Email: {app.applicant?.email || "N/A"}
                  </p>

                  <p>
                    Applied Date:{" "}
                    {app.createdAt
                      ? new Date(app.createdAt).toLocaleDateString("en-IN")
                      : "N/A"}
                  </p>

                  {app.resume && (
                    <p>
                      <a
                        href={getResumeUrl(app.resume)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Resume
                      </a>
                    </p>
                  )}

                  <label>Application Status:</label>

                  <select
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app._id, e.target.value)
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>

                </div>
              ))}

            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default RecruiterDashboard;
