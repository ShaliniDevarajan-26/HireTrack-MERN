
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await API.get(`/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        setError("Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return <div className="job-details"><h2>Loading job details...</h2></div>;
  }

  if (error || !job) {
    return <div className="job-details"><h2>{error || "Job not found."}</h2></div>;
  }

  return (
    <div className="job-details">
      <h1>{job.title}</h1>
      <h2>{job.company}</h2>

      <p>📍 {job.location}</p>
      <p>💰 {job.salary || "Salary not specified"}</p>
      <p>💼 {job.jobType}</p>

      <h3>Job Description</h3>
      <p>{job.description}</p>

      <h3>Required Skills</h3>
      {job.skills?.length > 0 ? (
        <ul>
          {job.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      ) : (
        <p>Skills not specified.</p>
      )}

      <Link to={`/apply/${id}`}>
        <button className="apply-btn">Apply Now</button>
      </Link>
    </div>
  );
}

export default JobDetails;
