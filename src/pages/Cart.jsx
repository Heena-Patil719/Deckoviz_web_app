import React, { useState } from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import { Minus, Plus, Trash2, Truck, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
    const navigate = useNavigate();
  const [count, setCount] = useState(1);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Topbar />

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Sidebar />

        <div style={{ flex: 1 }}>
          
          {/* 🔥 BACK BUTTON */}
          <div style={{ width: "100%" }}>
  
<div
  onClick={() => navigate(-1)} // 🔥 THIS DOES THE MAGIC
  style={{
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "10px",
    color: "#000",
    cursor: "pointer",
  }}
>
  <span style={{ fontSize: "18px" }}>←</span>
  <span>Back</span>
</div>

  <h2 style={{
    marginBottom: "20px",
    color: "#000",
    textAlign: "left" // 🔥 IMPORTANT
  }}>
    Add to Cart
  </h2>

</div>
          <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>

            {/* ================= LEFT ================= */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* ITEM CARD */}
              <div style={cardStyle}>
                <img src="/images/art1.jpg" style={imgStyle} />

                <div style={{ flex: 1 }}>
                  <h3 style={title}>Ancient Geeks</h3>
                  <p style={sub}>by Richard Mills</p>

                  <p style={small}>
                    Size: Mid <br /> Oil on canvas
                  </p>

                  {/* COUNTER */}
                  <div style={counter}>
                    <button onClick={() => setCount(c => Math.max(1, c - 1))} style={btn}>
                      <Minus size={14} />
                    </button>

                    <div style={countBox}>{count}</div>

                    <button onClick={() => setCount(c => c + 1)} style={btnBlue}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <Trash2 size={18} style={{ cursor: "pointer" }} />
                  <h3 style={{ marginTop: "40px", color: "#000" }}>$279</h3>
                </div>
              </div>

              {/* SHIPPING */}
              <div style={infoCard}>
  <div style={{ display: "flex",  gap: "10px" }}>
    
    {/* RADIO */}
<input type="radio" name="shipping" />

    <Truck size={18} />

    <span style={{ color: "#000" }}>
      Standard Shipping 
      <span style={{ color: "#3b82f6", marginLeft: "6px" }}>
        (Change)
      </span>
    </span>
  </div>

  <span style={{ color: "#000" }}>$0.00</span>
</div>

              {/* VOUCHER */}
              <h3 style={{ color: "#000" }}>Vouchers & Gift Cards</h3>

              <div style={infoCard}>
  <div style={{ display: "flex", gap: "10px" }}>
    
    {/* RADIO */}
<input type="radio" name="shipping" />

    <Gift size={18} />

    <span style={{ color: "#000" }}>
      Apply Gift Cards
    </span>
  </div>

  <span style={{ color: "#000" }}>$0.00</span>
</div>
            </div>

            {/* ================= RIGHT ================= */}
            <div style={rightCard}>
              
              <img src="/images/art1.jpg" style={{
                width: "100%",
                borderRadius: "12px",
                marginBottom: "10px"
              }} />

              <p style={{ fontSize: "12px", color: "#64748b" }}>+2 Items</p>

              <h4 style={{ margin: "10px 0", color: "#000" }}>
                Echoes of the Sea
              </h4>

              <p style={{ fontSize: "13px", color: "#64748b" }}>
                The painting includes a deep sea in echoes it can be a symbol of resilience
              </p>

              <hr />

              <div style={row}>
                <span>Item Price:</span>
                <span>$1309</span>
              </div>

              <div style={row}>
                <span>Sub Total:</span>
                <span>$1309</span>
              </div>

              <div style={row}>
                <span>Delivery Fees:</span>
                <span>$39</span>
              </div>

              <div style={{
                ...row,
                background: "#e0e7ff",
                padding: "10px",
                borderRadius: "8px",
                marginTop: "10px",
                fontWeight: "600"
              }}>
                <span>Total</span>
                <span>$1342</span>
              </div>
<button
  style={continueBtn}
  onClick={() => navigate("/payment")}
>
  Continue Order
</button>

              <p style={{ fontSize: "11px", color: "#94a3b8", textAlign: "center", marginTop: "10px" }}>
                Accepted Secure Payments Methods
              </p>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* 🔥 STYLES */

const cardStyle = {
  display: "flex",
  gap: "20px",
  padding: "18px",
  borderRadius: "16px",
  background: "#fff",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)"
};

const imgStyle = {
  width: "120px",
  height: "100px",
  borderRadius: "12px",
  objectFit: "cover"
};

const title = { margin: 0, color: "#000" };
const sub = { margin: "4px 0", color: "#000" };
const small = { fontSize: "13px", color: "#000" };

const counter = {
  display: "flex",
  marginTop: "10px",
  borderRadius: "8px",
  overflow: "hidden"
};

const btn = {
  width: "30px",
  height: "30px",
  border: "none",
  background: "#e5e7eb",
  cursor: "pointer"
};

const btnBlue = {
  ...btn,
  background: "#3b82f6",
  color: "#fff"
};

const countBox = {
  width: "40px",
  textAlign: "center",
  fontWeight: "600"
};

const infoCard = {
  padding: "16px",
  borderRadius: "12px",
  background: "#fff",
  display: "flex",
  justifyContent: "space-between",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
};

const rightCard = {
  width: "380px",
  background: "#fff",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "8px",
  color: "#000"
};

const continueBtn = {
  width: "100%",
  marginTop: "15px",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#3b82f6",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer"
};