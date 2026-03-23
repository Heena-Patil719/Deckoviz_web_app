import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { ShoppingCart, CreditCard } from "lucide-react";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Product() {
  const [count, setCount] = useState(0);
   const navigate = useNavigate(); // 🔥 MUST be inside component
  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Topbar />

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Sidebar />

        <div style={{ flex: 1 }}>
          {/* TITLE */}
          <h2 style={{ marginBottom: "20px" }}>Product Info page</h2>

          {/* 🔥 MAIN CARD */}
          <div
            style={{
              display: "flex",
              gap: "50px",
              background: "#fff",
              borderRadius: "22px",
              padding: "28px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
              alignItems: "flex-start",
              maxWidth: "1100px",
            }}
          >
            {/* IMAGE */}
            <img
              src="/images/art1.jpg"
              style={{
                width: "420px",
                height: "420px", // 🔥 square like design
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />

            {/* RIGHT CONTENT */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start", // 🔥 IMPORTANT
                textAlign: "left", // 🔥 IMPORTANT
                paddingTop: "10px",
              }}
            >
              <h3
                style={{
                  color: "#1d1f23",
                  fontWeight: "500",
                  marginBottom: "6px",
                  textAlign: "left",
                }}
              >
                Richard Mills
              </h3>

              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "black",
                  marginBottom: "12px",
                  textAlign: "left",
                }}
              >
                -The Spiral of Ocean: Solo Rafting, 2025
              </h2>
              <h1
                style={{
                  fontSize: "34px",
                  color: "#1e2125",
                  fontWeight: "700",
                  marginBottom: "16px",
                  textAlign: "left",
                }}
              >
                $ 2,861
              </h1>
              <p
                style={{
                  color: "#1e2125",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  textAlign: "left",
                }}
              >
                Oil on canvas <br />
                100*70*3 Cm <br />
                2025 <br />
                Category : Painting on canvas
              </p>
              {/* ABOUT */}
              <div style={{ marginTop: "20px", width: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h3
                    style={{
                      fontWeight: "700",
                      color: "#1e2125",
                      textAlign: "left",
                    }}
                  >
                    About the Product
                  </h3>

                  <span style={{ fontSize: "18px", color: "#64748b" }}>⌄</span>
                </div>

                <p
                  style={{
                    marginTop: "10px",
                    color: "#18191b",
                    fontSize: "14px",
                    lineHeight: "1.6",
                    textAlign: "left",
                    maxWidth: "500px", // 🔥 prevents stretching
                  }}
                >
                  Painting is an ancient medium and even with the introduction
                  of photography, film and digital technology, it still has
                  remained a persistent mode of expression...
                </p>
              </div>
            </div>
          </div>
          {/* 🔥 BUTTON SECTION */}
          <div
            style={{
              marginTop: "25px",
              background: "#bfdbfe",
              padding: "8px 34px",
              borderRadius: "20px",
              display: "flex",
              gap: "20px",
              width: "fit-content",
              boxShadow: "0 12px 25px rgba(0,0,0,0.12)",
            }}
          >
            {/* ADD TO CART */}
            <div
              style={{
                marginTop: "5px",
                background: "#bfdbfe",
                padding: "18px",
                borderRadius: "20px",
                display: "flex",
                gap: "25px",
                width: "fit-content",
                boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
              }}
            >
              {/* ADD TO CART */}
              {count === 0 ? (
                // 🔥 ADD TO CART
                <button
                  onClick={() => setCount(1)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 26px",
                    borderRadius: "30px",
                    border: "none",
                    background: "#e5e7eb",
                    color: "#1e293b",
                    fontWeight: "600",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              ) : (
                // 🔥 COUNTER
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    borderRadius: "30px",
                    overflow: "hidden",
                    background: "#e5e7eb",
                  }}
                >
                  {/* MINUS */}
                  <button
                    onClick={() => setCount((prev) => Math.max(0, prev - 1))}
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "none",
                      background: "#8ca7de",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Minus size={16} />
                  </button>

                  {/* COUNT */}
                  <div
                    style={{
                      minWidth: "40px",
                      textAlign: "center",
                      fontWeight: "600",
                      fontSize: "15px",
                      color: "#1e293b",
                    }}
                  >
                    {count}
                  </div>

                  {/* PLUS */}
                  <button
                    onClick={() => setCount((prev) => prev + 1)}
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "none",
                      background: "#3b82f6",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              )}

              {/* BUY NOW */}
              <button
                onClick={() => navigate("/cart")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 28px",
                  borderRadius: "30px",
                  border: "none",
                  background: "linear-gradient(90deg,#4f46e5,#6366f1)",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
