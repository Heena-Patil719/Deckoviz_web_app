import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function TrendingPage() {
  const navigate = useNavigate();

  const Card = () => (
    <div
      onClick={() => navigate("/product")}
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        cursor: "pointer",
      }}
    >
      <img
        src="/images/art1.jpg"
        alt="art"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "12px", color: "#000" }}>
        <h4 style={{ margin: "0 0 6px" }}>
          Solo Rafting, #2025
        </h4>

        <p style={{ fontSize: "12px", margin: 0 }}>
          Floating Alone in a River by Richard Mills.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
            fontSize: "13px",
          }}
        >
          <span>Richard Mills</span>
          <strong>$2861</strong>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        color: "#000",
      }}
    >
      <Topbar />

      <div
        style={{
          display: "flex",
          padding: "20px",
          gap: "20px",
        }}
      >
        <Sidebar />

        {/* 🔥 FULL PAGE CONTENT */}
        <div style={{ flex: 1 }}>
          <h2 style={{ marginBottom: "20px" }}>
            Trending Artworks
          </h2>

          {/* 🔥 BIG GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {Array(15).fill(0).map((_, i) => (
              <Card key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}