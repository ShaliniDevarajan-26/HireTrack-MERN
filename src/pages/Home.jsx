import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedJobs from "../components/FeaturedJobs";
import TopCompanies from "../components/TopCompanies";
import Categories from "../components/Categories";
import Stats from "../components/Stats";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import SearchFilter from "../components/SearchFilter";
import RecentJobs from "../components/RecentJobs";
import ScrollToTop from "../components/ScrollToTop";
function Home() {
  return (
    <div className="home">

      <Navbar />

      <Hero />
      <SearchFilter />
      <FeaturedJobs />
      <RecentJobs />
      <TopCompanies />
      <Categories />
      <Stats />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default Home;