    import React from "react";
    import Topbar from "../components/Topbar";
    import Sidebar from "../components/Sidebar";
import { Search, Image as ImageIcon } from "lucide-react";
         import { useNavigate } from "react-router-dom";


    export default function CollectionsPage() {
      const navigate = useNavigate();

const [selectedTag, setSelectedTag] = React.useState(null);
        const tags = [
        "Landscape",
        "Portrait",
        "Abstract",
        "Digital Art",
        "Minimalist",
        "Nature",
    ];
const images = [
  { src: "/images/art2.png", label: "Abstract", category: "Abstract" },
  { src: "/images/art3.png", label: "Minimalistic", category: "Minimalist" },
  { src: "/images/art4.png", label: "Nature", category: "Nature" },
  { src: "/images/art5.png", label: "Digital", category: "Digital Art" },
];
const filteredImages = selectedTag
  ? images.filter((img) => img.category === selectedTag)
  : images;
    return (
        <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
        <Topbar />

        <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
            <Sidebar />

            {/* 🔥 MAIN CONTENT */}
            <div style={{ flex: 1 }}>
            {/* 🔥 GRADIENT BOX */}
           <div
  style={{
    flex: 1,
    borderRadius: "20px",
    padding: "30px",

    // ✅ SOFT PURPLE → BLUE → PINK GRADIENT
    background:
      "linear-gradient(135deg, #dbeafe 0%, #e9d5ff 40%, #fbcfe8 100%)",

    // ✅ subtle grid effect (optional but matches UI)
    backgroundImage: `
      linear-gradient(135deg, #dbeafe 0%, #e9d5ff 40%, #fbcfe8 100%),
      linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
    `,
    backgroundSize: "cover, 40px 40px, 40px 40px",
  }}
>
                {/* HEADER */}
                <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                }}
                >
                <div>
                    <h2 style={{ margin: 0, color: "#000" }}>
                    Add Images to collection
                    </h2>
                    <p style={{ margin: 0, color: "#000" }}>
                    Find and add Images to collection
                    </p>
                </div>


<button
  onClick={() => navigate("/create-collection")}
  style={{
    padding: "10px 18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(90deg,#3b82f6,#2563eb)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "500",
    boxShadow: "0 10px 20px rgba(59,130,246,0.4)",
  }}
>
  + Create Collection
</button>
                </div>
{/* 🔥 SEARCH CARD */}
<div
  style={{
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(14px)",
    borderRadius: "18px",
    padding: "20px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
    marginBottom: "25px",
  }}
>
  {/* SEARCH ROW */}
  <div
    style={{
      display: "flex",
      gap: "12px",
      marginBottom: "15px",
      alignItems: "center",
    }}
  >
    {/* ICON */}
    <div
      style={{
        width: "50px",
        height: "50px",
        borderRadius: "14px",
        background: "#f1f5f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#000",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      <Search size={20} />
    </div>

    {/* INPUT */}
    <input
      placeholder="Search Images by keyboard"
      style={{
        flex: 1,
        padding: "14px 16px",
        borderRadius: "14px",
        border: "none",
        outline: "none",
        background: "#f1f5f9",
        fontSize: "14px",
        color: "#000",
      }}
    />

    {/* IMAGE SEARCH */}
    <button
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "12px 16px",
        borderRadius: "14px",
        border: "none",
        background: "#f1f5f9",
        cursor: "pointer",
        color: "#000",
        fontWeight: "500",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      <ImageIcon size={18} />
      Search by Images
    </button>
  </div>

  {/* 🔥 TAGS INSIDE CARD */}
  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
    {tags.map((tag, i) => (
  <button
    key={i}
    onClick={() =>
      setSelectedTag(tag === selectedTag ? null : tag)
    }
    style={{
      padding: "8px 14px",
      borderRadius: "20px",
      border: "none",
      cursor: "pointer",

      // ✅ ACTIVE TAG STYLE
      background:
        tag === selectedTag ? "#3b82f6" : "#eef2ff",
      color: tag === selectedTag ? "#fff" : "#000",

      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      transition: "0.2s",
    }}
  >
    {tag}
  </button>
))}
  </div>
</div>

                {/* 🔥 RECENT SEARCHES */}
                <h3 style={{ color: "#000", marginBottom: "15px" }}>
                Recent Searches
                </h3>

                <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                    "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "20px",
                }}
                >
{filteredImages.map((img, i) => (
  <div
    key={i}
    style={{
      position: "relative",
      borderRadius: "16px",
      overflow: "hidden",
      cursor: "pointer",
    }}
  >
    <img
      src={img.src}
      alt="img"
      style={{
        width: "100%",
        height: "180px",
        objectFit: "cover",
      }}
    />

    <div
      style={{
        position: "absolute",
        bottom: "10px",
        left: "12px",
        color: "#fff",
        fontWeight: "600",
        fontSize: "16px",
        textShadow: "0 2px 6px rgba(0,0,0,0.6)",
      }}
    >
      {img.label}
    </div>
  </div>
))}                </div>
            </div>
            </div>
        </div>
        </div>
    );
    }