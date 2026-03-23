import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function SharedPage() {
  const [activeTab, setActiveTab] = useState("byMe");

  return (
    <div style={{ display: "flex", background: "#f8fafc" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px 40px" }}>
        <Topbar />

        {/* Title */}
        <h1 style={{ marginTop: "20px", color: "#000", textAlign: "left", fontSize: "24px", fontWeight: "700" }}>
  Shared Images & Collections
</h1>
<p style={{ color: "#6b7280", marginBottom: "30px", textAlign: "left", fontSize: "14px", marginTop: "4px" }}>
  View and manage all your shared artworks and collections
</p>
        {/* Tabs */}
        <div
          style={{
            display: "flex",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
            overflow: "hidden",
            marginBottom: "30px",
          }}
        >
          <Tab
            text="Shared with me"
            active={activeTab === "withMe"}
            onClick={() => setActiveTab("withMe")}
          />
          <Tab
            text="Shared by me"
            active={activeTab === "byMe"}
            onClick={() => setActiveTab("byMe")}
          />
        </div>

        {/* Content */}
        {activeTab === "withMe" ? <SharedWithMe /> : <SharedByMe />}
      </div>
    </div>
  );
}

//////////////////////////////////////////////////
// 🔹 TAB COMPONENT
//////////////////////////////////////////////////
function Tab({ text, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        flex: 1,
        textAlign: "center",
        padding: "16px",
        cursor: "pointer",
        fontWeight: "500",
        borderBottom: active ? "3px solid #3b82f6" : "3px solid transparent",
        color: active ? "#2563eb" : "#6b7280",
        transition: "0.2s",
      }}
    >
      {text}
    </div>
  );
}

//////////////////////////////////////////////////
// 🔹 SHARED WITH ME
//////////////////////////////////////////////////
function SharedWithMe() {
  return (
    <>
      <Section title="Collections">
        <Card
          title="Abstract Expressions"
          images={[
            "/images/art1.jpg",
            "/images/art2.png",
            "/images/art3.png",
            "/images/art4.png",
          ]}
          people={[
            { name: "Sarah Johnson", avatar: "https://i.pravatar.cc/24?img=1" },
            { name: "Joey", avatar: "https://i.pravatar.cc/24?img=2" },
          ]}
        />
        <Card
          title="Abstract Expressions"
          images={["/images/art1.jpg", "/images/art2.png"]}
          people={[
            { name: "Sarah Johnson", avatar: "https://i.pravatar.cc/24?img=1" },
            { name: "Joey", avatar: "https://i.pravatar.cc/24?img=2" },
          ]}
        />
        <Card
          title="Abstract Expressions"
          images={["/images/art1.jpg", "/images/art2.png", "/images/art3.jpg"]}
          people={[
            { name: "Sarah Johnson", avatar: "https://i.pravatar.cc/24?img=1" },
            { name: "Joey", avatar: "https://i.pravatar.cc/24?img=2" },
          ]}
        />
      </Section>

      <Section title="Individual Artwork">
        <Card
          title="Vibrant Attraction"
          subtitle="Shared by Sarah Johnson & Joey"
          large
        />
        <Card
          title="Vibrant Attraction"
          subtitle="Shared by Sarah Johnson & Joey"
          large
        />
      </Section>
    </>
  );
}

//////////////////////////////////////////////////
// 🔹 SHARED BY ME
//////////////////////////////////////////////////
function SharedByMe() {
  return (
    <>
      <Section title="Collections">
        <Card
          title="Abstract Expressions"
          images={[
            "/images/art1.jpg",
            "/images/art2.png",
            "/images/art3.png",
            "/images/art4.png",
          ]}
          people={[
            { name: "James Martini", avatar: "https://i.pravatar.cc/24?img=3" },
            { name: "Sophie", avatar: "https://i.pravatar.cc/24?img=4" },
            { name: "Alex", avatar: "https://i.pravatar.cc/24?img=5" },
          ]}
        />
        <Card
          title="Abstract Expressions"
          images={["/images/art1.jpg", "/images/art2.png"]}
          people={[
            { name: "James Martini", avatar: "https://i.pravatar.cc/24?img=3" },
          ]}
        />
        <Card
          title="Abstract Expressions"
          images={[
            "/images/art1.jpg",
            "/images/art2.png",
            "/images/art3.png",
            "/images/art4.png",
          ]}
          people={[
            { name: "James Martini", avatar: "https://i.pravatar.cc/24?img=3" },
          ]}
        />
      </Section>

      <Section title="Individual Artwork">
        <Card
          title="Vibrant Attraction"
          subtitle="Shared with James martini"
          large
        />
        <Card
          title="Vibrant Attraction"
          subtitle="Shared with James martini"
          large
        />
      </Section>
    </>
  );
}

//////////////////////////////////////////////////
// 🔹 SECTION WRAPPER
//////////////////////////////////////////////////
function Section({ title, children }) {
  const [showAll, setShowAll] = useState(false);

  const childArray = React.Children.toArray(children);
  const visibleChildren = showAll ? childArray : childArray.slice(0, 3);

  return (
    <div style={{ marginBottom: "40px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "15px",
        }}
      >
        <h3 style={{ color: "#000" }}>{title}</h3>
        <span
          style={{ color: "#2563eb", cursor: "pointer" }}
          onClick={() => setShowAll(prev => !prev)}
        >
          {showAll ? "View less" : "View all"}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {visibleChildren}
      </div>
    </div>
  );
}
//////////////////////////////////////////////////
// 🔹 CARD COMPONENT
//////////////////////////////////////////////////
function Card({ title, subtitle, images = [], people = [] }) {
  const isCollection = images.length > 1;

  const gridCells = isCollection
    ? [...images.slice(0, 4), ...Array(Math.max(0, 4 - images.length)).fill(null)]
    : null;

  // Auto-generate subtitle from people if no subtitle prop provided
  const displaySubtitle = subtitle || (people.length > 0
    ? `Shared by ${people.map(p => p.name).join(" & ")}`
    : null);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        border: "0.5px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* IMAGE AREA */}
      {isCollection ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gridTemplateRows: "repeat(2, 1fr)",
            gap: "2px",
            height: "200px",
            flexShrink: 0,
          }}
        >
          {gridCells.map((img, idx) =>
            img ? (
              <img
                key={idx}
                src={img}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div key={idx} style={{ background: "#f3f4f6" }} />
            )
          )}
        </div>
      ) : (
        <img
          src={images[0] || "/images/art1.jpg"}
          alt=""
          style={{ width: "100%", height: "200px", objectFit: "cover", display: "block", flexShrink: 0 }}
        />
      )}

      {/* INFO AREA */}
      <div style={{ padding: "14px 16px 16px", background: "#fff" }}>
        <p style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: "600", color: "#111" }}>
          {title}
        </p>

        {displaySubtitle && (
          <p style={{ margin: "0 0 8px", fontSize: "13px", color: "#6b7280" }}>
            {displaySubtitle}
          </p>
        )}

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af" }}>
            • {images.length || 1} items
          </p>

          {people.length > 0 && (
            <div style={{ display: "flex" }}>
              {people.slice(0, 3).map((person, idx) => (
                <img
                  key={idx}
                  src={person.avatar}
                  alt={person.name}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "2px solid #fff",
                    marginLeft: idx === 0 ? 0 : "-8px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}