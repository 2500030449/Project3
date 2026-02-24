const PriceFilter = ({ filters, setFilters }) => {
  return (
    <input
      type="number"
      placeholder="Max Price"
      value={filters.price}
      onChange={(e) =>
        setFilters({ ...filters, price: e.target.value })
      }
      style={{ padding: "8px", margin: "10px" }}
    />
  );
};

export default PriceFilter;