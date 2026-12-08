
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Apply.css";

function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      setMessage("Please select your resume.");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", id);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);

    try {
      setLoading(true);
      setMessage("");

      const response = await API.post(
        "/applications",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(
        response.data.message || "Application submitted successfully!"
      );

      setTimeout(() => {
        navigate("/applicant");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Application submission failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-page">
      <h1>Apply For Job</h1>

      <form className="apply-form" onSubmit={handleSubmit}>
        <textarea
          placeholder="Cover Letter"
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          required
        />

        <label>Upload Resume (PDF, DOC, DOCX)</label>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResume(e.target.files[0] || null)}
          required
        />

        {message && <p>{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
}

export default Apply;
