import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function Marketplace() {
  const navigate = useNavigate();

  const SectionHeader = ({ title, route }) => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "12px",
        alignItems: "center",
        color: "#111827",
      }}
    >
      <h3 style={{ margin: 0 }}>{title}</h3>
      <span
        onClick={() => navigate(route)}
        style={{
          color: "#3b82f6",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        see all
      </span>
    </div>
  );

  const Card = () => (
    <div
      onClick={() => navigate("/product")}
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        cursor: "pointer",
        transition: "0.3s",
      }}
    >
      <img
        src="/images/art1.jpg"
        alt="art"
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "12px" }}>
        <h4 style={{ margin: "0 0 6px", color: "#111827" }}>
          Solo Rafting
        </h4>

        <p
          style={{
            fontSize: "12px",
            color: "#202022",
            margin: 0,
          }}
        >
          Floating Alone in a River by Richard Mills.
        </p>

        <div
          style={{
            display: "flex",
            color: "#111827",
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

  const sectionStyle = {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
  };

  const grid3 = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Topbar />

      <div
        style={{
          display: "flex",
          padding: "20px",
          gap: "20px",
        }}
      >
        <Sidebar />

        <div style={{ flex: 1 }}>
          <h2 style={{ marginBottom: "20px" }}>Marketplace</h2>

          {/* 🔥 TRENDING */}
          <div style={sectionStyle}>
            <SectionHeader
              title="Trending Artworks"
              route="/trending"
            />

            <div style={grid3}>
              {Array(3).fill(0).map((_, i) => (
                <Card key={i} />
              ))}
            </div>
          </div>

          {/* 🔥 FOR YOU */}
          <div style={sectionStyle}>
            <SectionHeader
              title="Artworks for you"
              route="/top-artworks"
            />

            <div style={grid3}>
              {Array(3).fill(0).map((_, i) => (
                <Card key={i} />
              ))}
            </div>
          </div>

          {/* 🔥 TOP ARTWORKS */}
          <div style={sectionStyle}>
            <SectionHeader
              title="Top Artworks"
              route="/top-artworks"
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "20px",
              }}
            >
              <img
                src="/images/art2.png"
                alt="art"
                style={{
                  width: "100%",
                  height: "250px",
                  borderRadius: "16px",
                  objectFit: "cover",
                }}
              />

              <img
                src="/images/art3.png"
                alt="art"
                style={{
                  width: "100%",
                  height: "250px",
                  borderRadius: "16px",
                  objectFit: "cover",
                  color: "#171717",
                }}
              />
            </div>
          </div>

          {/* 🔥 ARTISTS */}
          <div style={sectionStyle}>
            <SectionHeader
              title="Top Artist & Trending Artist"
              route="/artists"
            />

            <div
              style={{
                display: "flex",
                gap: "20px",
                overflowX: "auto",
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              {Array(10).fill(0).map((_, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <img
                    src="/images/pfpp.jpg"
                    alt="artist"
                    style={{
                      width: "70px",
                      height: "70px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginBottom: "6px",
                    }}
                  />

                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                    }}
                  >
                    Artist {i + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}