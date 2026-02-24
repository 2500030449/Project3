const Header = ({ title, subtitle }) => {
  return (
    <header
      style={{
        backgroundColor: "#f5f5f5",
        padding: "40px 20px",
        textAlign: "center",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h1 style={{ margin: "0 0 10px 0", fontSize: "2rem" }}>{title}</h1>
      {subtitle && (
        <p style={{ margin: 0, color: "#555", fontSize: "1.1rem" }}>
          {subtitle}
        </p>
      )}
    </header>
  );
};

export default Header;