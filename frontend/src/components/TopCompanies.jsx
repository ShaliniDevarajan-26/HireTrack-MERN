
import { useNavigate } from "react-router-dom";

function TopCompanies() {
  const navigate = useNavigate();

  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Zoho",
    "TCS",
    "Infosys",
  ];

  const handleCompanyClick = (company) => {
    navigate(`/jobs?company=${encodeURIComponent(company)}`);
  };

  return (
    <section className="top-companies">
      <h2>Top Companies Hiring</h2>

      <div className="company-container">
        {companies.map((company) => (
          <div
            className="company-card"
            key={company}
            onClick={() => handleCompanyClick(company)}
            style={{ cursor: "pointer" }}
          >
            <h3>{company}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopCompanies;
