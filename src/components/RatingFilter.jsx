const RatingFilter = ({ filters, setFilters }) => {
  return (
    <select
      value={filters.rating}
      onChange={(e) =>
        setFilters({ ...filters, rating: e.target.value })
      }
      style={{ padding: "8px", margin: "10px" }}
    >
      <option value="">All Ratings</option>
      <option value="4">4★ & above</option>
      <option value="4.5">4.5★ & above</option>
    </select>
  );
};

export default RatingFilter;