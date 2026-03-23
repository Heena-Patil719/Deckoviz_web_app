import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Copy,
  Globe,
  Plus,
  MessageSquare,
  LayoutGrid,
} from "lucide-react";

export default function Sidebar() {
   const navigate = useNavigate();
   const location = useLocation();
  const links = [
  { label: "See all your collections", icon: <Copy size={22} />, path: "/collections" },
  { label: "MarketPlace", icon: <Globe size={22} />, path: "/marketplace" },
  { label: "Create Collection/ Add Media", icon: <Plus size={26} />, path: "/add-media" },
  { label: "Shared", icon: <MessageSquare size={22} />, path: "/shared" },
  { label: "Social Feed", icon: <LayoutGrid size={22} />, path: "/feed" },
];

  return (
    <aside
      style={{
 position: "sticky",
top: "90px", // 👈 same as topbar height + spacing // ❌ remove fixed
alignSelf: "flex-start", // 👈 important for sticky to work
 marginTop: "90px", // 👈 pushes it below topbar
        bottom: "24px",
        width: "90px",
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        borderRadius: "24px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px 0",
        gap: "28px", // 🔥 spacing like image
      }}
    >
      {/* Logo */}
      <img
        src="/images/Logo.png"
        alt="logo"
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "10px",
        }}
      />

      {links.map((item, i) => {
const isActive = location.pathname.startsWith(item.path);

        return (
          <button
            key={i}
            title={item.label}
            onClick={() => navigate(item.path)}
           style={{
  width: isActive ? "70px" : "60px",
  height: isActive ? "70px" : "60px",
  borderRadius: "50%",
  border: isActive ? "none" : "1px solid #e5e7eb",
  background: isActive ? "#3b82f6" : "#ffffff",
  color: isActive ? "#fff" : "#52525b",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  outline: "none",

  boxShadow: isActive
    ? "0 12px 24px rgba(59,130,246,0.45)"
    : "0 8px 18px rgba(0,0,0,0.08)",

  transform: isActive ? "scale(1.08)" : "scale(1)",

  transition: "all 0.2s ease",
}}

            // 💥 CLICK EFFECT
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "scale(0.92)";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}

            // ✨ HOVER
           onMouseEnter={(e) => {
  if (!isActive) {
    e.currentTarget.style.background = "#f1f5f9";
  }
  e.currentTarget.style.transform = "scale(1.08)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.background = isActive ? "#3b82f6" : "#ffffff";
  e.currentTarget.style.transform = isActive ? "scale(1.08)" : "scale(1)";
}}
          >
            {item.icon}
          </button>
        );
      })}
    </aside>
  );
}