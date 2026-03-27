import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const HomePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Welcome {user?.name || ""} 👋</h1>
      <p>Use navbar to search products and view cart</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default HomePage;