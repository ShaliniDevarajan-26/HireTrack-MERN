
import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    "Software Development",
    "UI/UX Design",
    "Artificial Intelligence",
    "Data Science",
    "Cloud Computing",
    "Cyber Security",
  ];

  const handleCategoryClick = (category) => {
    navigate(`/jobs?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="categories">
      <h2>Browse By Category</h2>

      <div className="category-container">
        {categories.map((category) => (
          <div
            className="category-card"
            key={category}
            onClick={() => handleCategoryClick(category)}
            style={{ cursor: "pointer" }}
          >
            <h3>{category}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
