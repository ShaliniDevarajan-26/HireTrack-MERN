function TopCompanies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Zoho",
    "TCS",
    "Infosys",
  ];

  return (
    <section className="top-companies">
      <h2>Top Companies Hiring</h2>

      <div className="company-container">
        {companies.map((company, index) => (
          <div className="company-card" key={index}>
            <h3>{company}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopCompanies;