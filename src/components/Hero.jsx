import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>Find Your Dream Job</h1>

        <p>
          Discover thousands of opportunities from top companies
          and build your career with confidence.
        </p>
        <div className="search-box">

  <input
    type="text"
    placeholder="Search jobs, companies, or skills..."
  />

  <button className="search-btn">
    Search
  </button>

</div>

       <Link to="/jobs" className="explore-btn">
  Explore Jobs
</Link>
        <div className="skills">

  <span>React</span>

  <span>MERN</span>

  <span>Python</span>

  <span>Java</span>

  <span>AI</span>

</div>


      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700"
          alt="Professionals finding jobs"
        />

      </div>

    </section>
  );
}

export default Hero;