import React, { useState } from "react";
import { Bell, Settings, Menu, Search, User, CreditCard, FileText, HelpCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
const [activeItem, setActiveItem] = useState(null);

  const menuItems = [
    { name: "Account", icon: <User size={18} /> },
    { name: "Subscription", icon: <CreditCard size={18} /> },
    { name: "Billing", icon: <FileText size={18} /> },
    { name: "Settings", icon: <Settings size={18} /> },
    { name: "Support", icon: <HelpCircle size={18} /> },
    { name: "Sign out", icon: <LogOut size={18} /> },
  ];

  return (
    <header
      style={{
  position: "sticky",
  top: "10px",

  width: "calc(100% - 140px)", // 👈 accounts for sidebar width
  marginLeft: "45px", // 👈 aligns after sidebar

  height: "80px", // 🔥 slightly bigger

  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(12px)",
  borderRadius: "20px",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  padding: "0 28px", // 🔥 more breathing space

  zIndex: 998,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
}}
    >
      {/* LEFT */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <img src="/images/Logo.png" alt="logo" style={{ width: "32px", height: "32px", borderRadius: "50%" }} />

        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "600", color: "#000" }}>
          Deckoviz
        </h2>

        <div style={{ position: "relative", marginLeft: "10px" }}>
          <Search size={16} style={{ position: "absolute", top: "50%", left: "12px", transform: "translateY(-50%)", color: "#94a3b8" }} />
          <input
            placeholder="Search..."
            style={{
              padding: "10px 14px 10px 36px",
              borderRadius: "999px",
              border: "none",
              width: "240px",
              background: "#f1f5f9",
              outline: "none",
              fontSize: "14px",
            }}
          />
        </div>
      </div>

      {/* RIGHT */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", position: "relative" }}>
        
        <img
          src="/images/pfp.jpg"
          alt="profile"
          onClick={() => navigate("/profile")}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
            border: "2px solid #3b82f6"
          }}
        />

        <Bell size={20} color="#475569" style={{ cursor: "pointer" }} />
        <Settings size={20} color="#475569" style={{ cursor: "pointer" }} />

        {/* HAMBURGER */}
        <Menu
          size={20}
          color="#475569"
          style={{ cursor: "pointer" }}
          onClick={() => setMenuOpen(!menuOpen)}
        />

        {/* 🔥 DROPDOWN MENU */}
        {menuOpen && (
          <div
            style={{
              position: "absolute",
              top: "60px",
              right: "0",
              width: "220px",
              background: "linear-gradient(180deg, #f8fafc, #e0e7ff)",
              borderRadius: "14px",
              padding: "10px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            }}
          >
            {menuItems.map((item) => (
  <div
    key={item.name}
    onClick={() => {
  setActiveItem(item.name);

  if (item.name === "Account") {
    navigate("/profile"); // ✅ go to profile page
  }
  if (item.name === "Subscription") {
  navigate("/subscription"); // ✅ THIS
}

  if (item.name === "Sign out") {
    localStorage.clear();
    navigate("/");
  }
    setMenuOpen(false); // 🔥 closes dropdown
}}
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 12px",
      borderRadius: "10px",
      cursor: "pointer",
      background:
        activeItem === item.name
          ? "linear-gradient(90deg, #3b82f6, #60a5fa)"
          : "transparent",
      color: activeItem === item.name ? "#fff" : "#1e293b",
      marginBottom: "6px",
    }}
  >
    <span>{item.name}</span>
    {item.icon}
  </div>
))}
          </div>
        )}
      </div>
    </header>
  );
}