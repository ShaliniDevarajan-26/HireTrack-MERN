function Testimonials() {
  const reviews = [
    {
      name: "Rahul",
      role: "Software Engineer",
      review: "I got my dream job through Job Board ATS. The process was simple and fast."
    },
    {
      name: "Priya",
      role: "UI/UX Designer",
      review: "A clean platform with genuine companies. Highly recommended!"
    },
    {
      name: "Arun",
      role: "AI Engineer",
      review: "The application process was smooth and I received interview calls quickly."
    }
  ];

  return (
    <section className="testimonials">
      <h2>What Our Users Say</h2>

      <div className="testimonial-container">
        {reviews.map((user, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{user.review}"</p>
            <h3>{user.name}</h3>
            <span>{user.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;