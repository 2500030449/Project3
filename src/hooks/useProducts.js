import { useEffect, useState } from "react";
import { products as mockData } from "../data/products";

export const useProducts = (filters) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      let filtered = mockData;

      if (filters.search) {
        filtered = filtered.filter((item) =>
          item.name.toLowerCase().includes(filters.search.toLowerCase())
        );
      }

      if (filters.category) {
        filtered = filtered.filter(
          (item) => item.category === filters.category
        );
      }

      if (filters.price) {
        filtered = filtered.filter((item) => item.price <= filters.price);
      }

      if (filters.rating) {
        filtered = filtered.filter((item) => item.rating >= filters.rating);
      }

      setData(filtered);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters]);

  return { data, loading };
};