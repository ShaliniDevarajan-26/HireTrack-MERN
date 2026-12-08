function WhyChooseUs() {
  const features = [
    {
      title: "Verified Companies",
      desc: "Apply only to trusted and verified companies."
    },
    {
      title: "Easy Applications",
      desc: "Apply for jobs with just one click."
    },
    {
      title: "Latest Opportunities",
      desc: "Thousands of new jobs are posted every day."
    }
  ];

  return (
    <section className="why-us">
      <h2>Why Choose Us?</h2>

      <div className="why-container">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;