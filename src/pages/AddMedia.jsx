import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { UploadCloud, Image, Video, Music, Eye, Trash2 } from "lucide-react";
export default function AddMedia() {

  const [hoverIndex, setHoverIndex] = useState(null);
  const [files, setFiles] = useState([
    "/images/art1.jpg",
    "/images/art2.png",
    "/images/art3.png",
  ]);
const handleFiles = (selectedFiles) => {
  const fileArray = Array.from(selectedFiles);

  const imageFiles = fileArray.map((file) => ({
    url: URL.createObjectURL(file),
    file,
  }));

  setFiles((prev) => [...prev, ...imageFiles]);
};

const handleDrop = (e) => {
  e.preventDefault();
  handleFiles(e.dataTransfer.files);
};

const handleBrowse = (e) => {
  handleFiles(e.target.files);
};
  return (
    <div style={{ display: "flex", background: "#f5f7fb", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Topbar />

<div style={{ padding: "20px 40px", marginTop: "90px" }}>
          {/* Title */}
          <div style={{ textAlign: "left", marginBottom: "20px" }}>
  <h2
  style={{
    marginBottom: "5px",
    color: "#111827", // ✅ strong dark color
    fontWeight: "600",
  }}
>
  Add Media
</h2>
<p
  style={{
    color: "#374151", // darker than before
  }}
>
  Add images, videos or artworks and many more...
</p>
</div>

          {/* Upload Box */}
          <div
  onDragOver={(e) => e.preventDefault()}
  onDrop={handleDrop}
  style={{
    background: "#ffffff",
    borderRadius: "18px",
    padding: "40px",
    textAlign: "left",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    marginBottom: "30px",
    border: "2px dashed #d1d5db",
    cursor: "pointer",
  }}
>
  {/* Hidden Input */}
  <input
    type="file"
    multiple
    accept="image/*"
    id="fileInput"
    style={{ display: "none" }}
    onChange={handleBrowse}
  />

  {/* Upload Icon */}
  <div
    style={{
      width: "70px",
      height: "70px",
      borderRadius: "50%",
      background: "#f1f5f9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 15px",
    }}
  >
    <UploadCloud size={28} color="#3b82f6" />
  </div>

  <p style={{ fontWeight: "500" }}>
    Drag and drop files here, or{" "}
    <span
      style={{ color: "#3b82f6", cursor: "pointer" }}
      onClick={() => document.getElementById("fileInput").click()}
    >
      Browse
    </span>
  </p>

  <p style={{ fontSize: "14px", color: "#6b7280" }}>
    Upload multiple artworks at once. Max file size of 20MB per file.
  </p>
</div>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {files.map((file, i) => (
  <div
    key={i}
    onMouseEnter={() => setHoverIndex(i)}
    onMouseLeave={() => setHoverIndex(null)}
    style={{
      width: "260px",
      height: "160px",
      borderRadius: "16px",
      overflow: "hidden",
      position: "relative",
      boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    }}
  >
    <img
      src={file}
      alt=""
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />

    {/* Overlay */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        opacity: hoverIndex === i ? 1 : 0, // ✅ CONTROLLED HERE
        transition: "0.3s",
      }}
    >
<button style={iconBtn}>
  <Eye size={18} />
</button>

<button style={iconBtn}>
  <Trash2 size={18} />
</button>
    </div>
  </div>
))}
            {/* Add More Box */}
            <div
              style={{
                width: "260px",
                height: "160px",
                borderRadius: "16px",
                border: "2px dashed #d1d5db",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6b7280",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Add More +
            </div>
          </div>
        </div>
      </div>

      {/* Hover CSS */}
      <style>
        {`
.imageCard:hover .hoverBox {
  opacity: 1;
  pointer-events: auto;
}
`}
      </style>
    </div>
  );
}
const iconBtn = {
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  border: "none",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(6px)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
