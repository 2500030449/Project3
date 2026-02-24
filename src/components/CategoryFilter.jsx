const CategoryFilter = ({ filters, setFilters }) => {
  const categories = ["", "Electronics", "Fashion", "Furniture", "Beauty", "Sports"];

  return (
    <select
      value={filters.category}
      onChange={(e) =>
        setFilters({ ...filters, category: e.target.value })
      }
      style={{ padding: "8px", margin: "10px" }}
    >
      {categories.map((cat, index) => (
        <option key={index} value={cat}>
          {cat === "" ? "All Categories" : cat}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;