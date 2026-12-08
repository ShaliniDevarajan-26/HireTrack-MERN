function Categories() {
  const categories = [
    "Software Development",
    "UI/UX Design",
    "Artificial Intelligence",
    "Data Science",
    "Cloud Computing",
    "Cyber Security",
  ];

  return (
    <section className="categories">
      <h2>Browse By Category</h2>

      <div className="category-container">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <h3>{category}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;