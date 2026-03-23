import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

export default function Payment() {
  const navigate = useNavigate();
  // 🔥 STATE (add at top of component)
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [form, setForm] = useState({
    name: "",
    expiry: "",
    cvv: "",
    card: "",
  });
  const addresses = [
    {
      id: "home",
      title: "Home",
      phone: "(424) 985-8942",
      address: "114 Glann Rd\nApalachin, New York(NY),\n13732",
    },
    {
      id: "office",
      title: "Offices",
      phone: "(424) 985-8942",
      address: "114 Glann Rd\nApalachin, New York(NY),\n13732",
    },
  ];

  return (
    <div style={{ background: "#f6f7fb", minHeight: "100vh" }}>
      <Topbar />

      <div style={{ display: "flex", padding: "20px" }}>
        <Sidebar />

        {/* MAIN */}
        <div
          style={{
            flex: 1,
            padding: "10px 0 0 20px", // 🔥 left aligned
            overflow: "hidden",
          }}
        >
          {/* BACK */}
          {/* HEADER ROW */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <div
              onClick={() => navigate(-1)}
              style={{
                cursor: "pointer",
                marginBottom: "5px",
                color: "#000",
                fontSize: "14px",
              }}
            >
              ← Back
            </div>

            <h2 style={{ color: "#000", marginBottom: "20px" }}>
              Payment Details
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              gap: "30px",
              alignItems: "flex-start",
              width: "100%",
            }}
          >
            {/* ================= LEFT ================= */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {/* SHIPPING */}
              <div style={card}>
                {/* HEADER */}
                <h3 style={{ color: "#000", marginBottom: "10px" }}>
                  Shipping Address
                </h3>

                {/* ADD ADDRESS */}
                <div style={addRow}>
                  <span style={{ fontSize: "18px" }}>+</span>
                  <span style={{ color: "#a855f7", cursor: "pointer" }}>
                    Add to Address
                  </span>
                </div>

                {/* ADDRESS LIST */}
                <div
                  style={{ display: "flex", gap: "20px", marginTop: "15px" }}
                >
                  {addresses.map((item) => {
                    const isActive = selectedAddress === item.id;

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedAddress(item.id)}
                        style={{
                          ...addressBox,
                          ...(isActive && activeBox),
                        }}
                      >
                        {/* 3 DOTS */}
                        <div style={dots}>⋯</div>

                        <h4 style={title}>{item.title}</h4>

                        <p style={text}>{item.phone}</p>

                        <p style={text}>
                          {item.address.split("\n").map((line, i) => (
                            <span key={i}>
                              {line} <br />
                            </span>
                          ))}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CARDS */}
              <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
                {[1, 2].map((card, index) => (
                  <div key={index} style={cardContainer}>
                    {/* HEADER */}
                    <div style={cardHeader}>
                      <span>Add Card</span>
                      <span style={{ fontSize: "20px", cursor: "pointer" }}>
                        +
                      </span>
                    </div>

                    {/* IMAGE */}
                    <img src="/images/card.png" style={cardImage} />

                    {/* DETAILS */}
                    <div style={{ marginTop: "10px" }}>
                      <h4 style={{ marginBottom: "10px", color: "#000" }}>
                        Card details
                      </h4>


<div style={{ position: "relative" }}>
  <input
    placeholder="1234 5678 9101 22334"
    style={input}
    value={form.card}
    onChange={(e) => setForm({ ...form, card: e.target.value })}
  />
  <span style={arrow}>⌄</span>
</div>

                      <div style={row}>
                        <span>Balance</span>
                        <span>$28,678.65</span>
                      </div>

                      <div style={row}>
                        <span>Currency</span>
                        <span>USD</span>
                      </div>

                      <div style={row}>
                        <span>Status card</span>
                        <span>06/24 (Active)</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= RIGHT ================= */}
            <div style={rightCard}>
              <p style={formTitle}>
                Fill in your payment details and complete the order
              </p>

              {/* NAME */}
              <label style={label}>Name on card*</label>

<div style={{ position: "relative", marginBottom: "10px" }}>
  <input
    placeholder="James william"
    style={input}
    value={form.name}
    onChange={(e) => setForm({ ...form, name: e.target.value })}
  />
  <span style={arrow}>⌄</span>
</div>

              {/* ROW */}
              <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
  
  <div style={{ flex: 1 }}>
    <label style={label}>Expiry Date*</label>

    <div style={{ position: "relative" }}>
      <input
  placeholder="MM/YY"
  style={input}
  value={form.expiry}
  maxLength={5}
  onChange={(e) => {
    let value = e.target.value.replace(/\D/g, ""); // only numbers

    if (value.length > 4) value = value.slice(0, 4);

    if (value.length >= 3) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }

    setForm({ ...form, expiry: value });
  }}
/>
      <span style={arrow}>⌄</span>
    </div>
  </div>

  <div style={{ flex: 1 }}>
    <label style={label}>CVV*</label>

    <div style={{ position: "relative" }}>
      <input
  placeholder="123"
  style={input}
  maxLength={3}   // 🔥 limit to 3 digits
  value={form.cvv}
  onChange={(e) =>
    setForm({ ...form, cvv: e.target.value.replace(/\D/g, "") })
  }
/>
      <span style={arrow}>⌄</span>
    </div>
  </div>

</div>
{/* CARD NUMBER */}
<label style={label}>Card Number*</label>

<div style={{ position: "relative", marginBottom: "12px" }}>
  <input
    placeholder="1234 5678 9101 22334"
    style={input}
    value={form.card}
    onChange={(e) => setForm({ ...form, card: e.target.value })}
  />
  <span style={arrow}>⌄</span>
</div>
              {/* BUTTON */}
              <button
                style={placeBtn}
                onClick={() => {
                  if (!form.name || !form.expiry || !form.cvv || !form.card) {
                    alert("Fill all the details");
                  } else {
                    alert("Payment successful");
                  }
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
};
const addRow = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  color: "#000",
  cursor: "pointer",
};

const addressBox = {
  position: "relative",
  padding: "18px",
  width: "230px",
  borderRadius: "14px",
  border: "1px solid #d4d4d8",
  transition: "all 0.2s ease",
  background: "#fff",
  cursor: "pointer",
  transition: "0.2s",
  color: "#000",
};

const activeBox = {
  border: "2px solid #d946ef", // 💜 pink
  background: "#f5f3ff",
};

const dots = {
  position: "absolute",
  top: "10px",
  right: "12px",
  cursor: "pointer",
  fontSize: "18px",
};

const title = {
  margin: "0 0 6px",
  fontWeight: "600",
  color: "#000",
};

const text = {
  margin: 0,
  fontSize: "13px",
  color: "#000",
  lineHeight: "1.4",
};

const address = {
  padding: "15px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  width: "150px",
  cursor: "pointer",
};

const addressActive = {
  ...address,
  border: "2px solid #a855f7",
};

const small = {
  fontSize: "12px",
  color: "#64748b",
};

const cardBox = {
  flex: 1,
  background: "#fff",
  borderRadius: "16px",
  padding: "15px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
};

const cardImg = {
  width: "100%",
  borderRadius: "10px",
};

const rightCard = {
  flex: "0 0 380px", // ✅ fixes overflow
  maxWidth: "350px",
  background: "#fff",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
};

const input = {
  width: "100%",
  padding: "12px 40px 12px 14px",
  margin: "6px 0 14px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  background: "#f8fafc",
  fontSize: "14px",
  outline: "none",
  color: "#000",
  appearance: "none",
  boxSizing: "border-box"   // 🔥 THIS FIXES OVERFLOW
};

const label = {
  fontSize: "13px",
  color: "#000",
  marginBottom: "4px",
  display: "block",
  fontWeight: "500",
  textAlign: "left"   // 🔥 fix alignment
};

const formTitle = {
  fontSize: "14px",
  color: "#000", // 🔥 black text
  marginBottom: "12px",
  textAlign: "left", // 🔥 force left
};

const placeBtn = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(to right, #3b82f6, #2563eb)",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
  marginTop: "16px",
  boxShadow: "0 6px 15px rgba(59,130,246,0.4)",
};

const cardContainer = {
  flex: "0 0 260px", // 🔥 fixed width (not stretching)
  maxWidth: "240px",
  borderRadius: "16px",
  padding: "12px", // 🔥 less padding = thinner
  background: "linear-gradient(135deg, #e0e7ff, #f5f3ff)",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
};
const cardHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "6px 8px", // 🔥 smaller header
  borderRadius: "10px",
  fontWeight: "500",
  fontSize: "13px",
  color: "#000",
};
const cardImage = {
  width: "100%",
  height: "130px", // 🔥 control height
  objectFit: "cover",
  borderRadius: "10px",
  background: "#000",
  padding: "4px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.25)",
};
const row = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "12px", // 🔥 smaller text
  marginBottom: "4px",
  color: "#000",
};

const arrow = {
  position: "absolute",
  right: "12px",
  top: "40%",
  transform: "translateY(-50%)",
  fontSize: "14px",
  color: "#64748b",
  pointerEvents: "none",
};
