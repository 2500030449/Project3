const SearchBar = ({ filters, setFilters }) => {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={filters.search}
      onChange={(e) =>
        setFilters({ ...filters, search: e.target.value })
      }
    />
  );
};

export default SearchBar;