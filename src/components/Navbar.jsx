import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <nav style={{ padding: "15px", background: "#222" }}>
      
      <Link to="/" style={styles.link}>
        Home
      </Link>

      <Link to="/search" style={styles.link}>
        Search
      </Link>

      <Link to="/signup" style={styles.link}>
        Signup
      </Link>

      {/* ✅ ADD THIS */}
      <Link to="/cart" style={styles.link}>
        Cart 🛒 ({cartCount})
      </Link>

    </nav>
  );
};

const styles = {
  link: {
    color: "white",
    marginRight: "20px",
    textDecoration: "none",
  },
};

export default Navbar;