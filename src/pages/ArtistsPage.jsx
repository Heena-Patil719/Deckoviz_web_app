import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";

export default function ArtistsPage() {
  const artists = [
    "Stven ross",
    "Mark Grotja",
    "Ruby Rose",
    "Alma Parks",
  ];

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
          {/* HEADER + FILTER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2>Top Artist & Trending Artist</h2>

            {/* FILTER BUTTONS */}
            <div style={{ display: "flex", gap: "10px" }}>
              {["Filters", "Price", "Medium", "Style"].map((f, i) => (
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
              ))}
            </div>
          </div>

          {/* 🔥 ARTIST GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(120px, 1fr))",
              gap: "30px",
              textAlign: "center",
            }}
          >
            {Array(32)
              .fill(0)
              .map((_, i) => (
                <div key={i}>
                  <img
                    src="/images/pfpp.jpg"
                    alt="artist"
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginBottom: "8px",
                      boxShadow:
                        "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />

                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    {artists[i % 4]}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}