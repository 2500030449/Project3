import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "15px", background: "#222" }}>
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>
        Home
      </Link>
      <Link to="/search" style={{ color: "white", marginRight: "20px" }}>
        Search
      </Link>
      <Link to="/signup" style={{ color: "white" }}>
        Signup
      </Link>
    </nav>
  );
};

export default Navbar;