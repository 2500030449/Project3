import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f093fb, #f5576c, #4facfe)",
        backgroundSize: "400% 400%",
        animation: "gradientBG 15s ease infinite",
        color: "black",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <Header
        title="Multi-Category Search Platform"
        subtitle="Search products across multiple categories easily."
      />

      <div style={{ marginTop: "40px" }}>
        <button
          onClick={() => navigate("/search")}
          style={{
            padding: "15px 30px",
            fontSize: "1.2rem",
            fontWeight: "bold",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#ffba08",
            color: "#222",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            transition: "transform 0.2s, background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.backgroundColor = "#f48c06";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.backgroundColor = "#ffba08";
          }}
        >
          Start Searching
        </button>
      </div>

      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          top: "10%",
          left: "5%",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          bottom: "5%",
          right: "5%",
        }}
      />

      {/* Gradient animation */}
      <style>
        {`
          @keyframes gradientBG {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }
        `}
      </style>
    </div>
  );
};

export default HomePage;