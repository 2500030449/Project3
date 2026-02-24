const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "10px",
        padding: "15px",
        margin: "15px",
        width: "220px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
      }}
    >
      {/* ✅ REAL IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "120px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "10px",
        }}
      />

      <h3 style={{ fontSize: "1.1rem", margin: "5px 0", textAlign: "center" }}>
        {product.name}
      </h3>

      <p style={{ fontSize: "0.9rem", color: "#777", margin: "3px 0" }}>
        {product.category}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "5px 0",
        }}
      >
        <span
          style={{
            backgroundColor: "#28a745",
            color: "white",
            padding: "2px 6px",
            borderRadius: "4px",
            fontSize: "0.85rem",
            fontWeight: "bold",
          }}
        >
          ₹{product.price}
        </span>
      </div>

      <p style={{ color: "#f39c12", margin: "5px 0" }}>
        {"★".repeat(Math.floor(product.rating))}
        {"☆".repeat(5 - Math.floor(product.rating))}
      </p>

      <button
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;