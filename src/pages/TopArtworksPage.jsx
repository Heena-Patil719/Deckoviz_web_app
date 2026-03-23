import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function TopArtworksPage() {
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
        transition: "0.3s",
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

        {/* 🔥 MAIN CONTENT */}
        <div style={{ flex: 1 }}>
          {/* HEADER + FILTERS */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2>Top Artworks</h2>

            {/* FILTER BUTTONS */}
            <div style={{ display: "flex", gap: "10px" }}>
              {["Filters", "Price", "Medium", "Style", "More..."].map(
                (f, i) => (
                  <button
                    key={i}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "10px",
                      border: "none",
                      background:
                        i === 0
                          ? "linear-gradient(90deg,#3b82f6,#a855f7)"
                          : "#e5e7eb",
                      color: i === 0 ? "#fff" : "#000",
                      cursor: "pointer",
                      fontWeight: "500",
                    }}
                  >
                    {f}
                  </button>
                )
              )}
            </div>
          </div>

          {/* 🔥 GRID LIKE IMAGE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {Array(16).fill(0).map((_, i) => (
              <Card key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}