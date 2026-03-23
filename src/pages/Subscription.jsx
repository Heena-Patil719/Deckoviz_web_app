import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { CreditCard, Calendar } from "lucide-react";
import { Sparkles, Box, Search, Headphones, BarChart } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Subscription() {
  const [active, setActive] = useState("monthly");

  return (
    <div style={{ display: "flex", background: "linear-gradient(135deg, #f8fafc, #e0e7ff, #fce7f3)",
minHeight: "100vh", }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px 40px" }}>
        <Topbar />

        {/* BACK */}
<div style={{ marginTop: "10px" }}>
  <p
    style={{
      cursor: "pointer",
      textAlign: "left",
      color: "#000",
      fontSize: "14px",
      fontWeight: "500",
    }}
  >
    ← Back
  </p>
</div>

        {/* HEADER */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <p style={{ color: "#000", fontSize: "12px", letterSpacing: "2px" }}>
            PRICING PLAN
          </p>

          <h1 style={{ color: "#000", margin: "10px 0" }}>
            Plans for Everyone
          </h1>

          {/* TOGGLE */}
         <div
  style={{
    display: "flex",
    justifyContent: "center", // ✅ center horizontally
    marginTop: "30px",
  }}
>
  <div style={toggleWrapper}>
    <div
      onClick={() => setActive("monthly")}
      style={{
        ...toggleBtn,
        background: active === "monthly" ? "#3b82f6" : "transparent",
        color: active === "monthly" ? "#fff" : "#000",
      }}
    >
      Monthly
    </div>

    <div
      onClick={() => setActive("yearly")}
      style={{
        ...toggleBtn,
        background: active === "yearly" ? "#3b82f6" : "transparent",
        color: active === "yearly" ? "#fff" : "#000",
      }}
    >
      Yearly
    </div>
  </div>
</div>
        </div>

        {/* CARDS */}
        {active === "monthly" ? (
  <div style={cardWrapper}>
    <PlanCard
      title="BASIC"
      price="$19"
      desc="For Basic Art Lover"
      features={[
        "Browse public galleries",
        "Follow Artist",
        "Limited uploads",
      ]}
    />

    <PlanCard
      title="ADVANCED"
      price="$99"
      highlight
      desc="For Pro Art Lover"
      features={[
        "Create and share Private Collection",
        "Priority listing search",
        "Advanced profile & gallery customization",
      ]}
    />

    <PlanCard
      title="PREMIUM"
      price="$299"
      desc="For Professional Artist"
      features={[
        "Unlimited uploads",
        "Access to marketplace / sell art",
        "Direct messaging with collectors",
      ]}
    />
  </div>
) : (
  <YearlyCheckout />
)}
      </div>
    </div>
  );
}

////////////////////////////////////////////////////////////

function PlanCard({ title, price, desc, features, highlight }) {
  return (
    <div
      style={{
        flex: 1,
        background: "#fff",
        borderRadius: "20px",
        padding: "25px",
        position: "relative",
        overflow: "hidden",
        border: highlight ? "2px solid #3b82f6" : "1px solid #e5e7eb",
        boxShadow: highlight
          ? "0 20px 50px rgba(59,130,246,0.25)"
          : "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      {/* GRADIENT BLOB */}
      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "140px",
          height: "140px",
          background: highlight
            ? "radial-gradient(circle, #3b82f6, #9333ea)"
            : "radial-gradient(circle, #facc15, #fb7185)",
          borderRadius: "50%",
          opacity: 0.4,
        }}
      />

      {/* BADGE */}
      <span style={badge}>{title}</span>

      {/* PRICE */}
      <h1 style={{ margin: "20px 0", color: "#000" }}>
        {price} <span style={{ fontSize: "14px" }}>/month</span>
      </h1>

      <p style={{ color: "#000", marginBottom: "10px" }}>{desc}</p>

      <p style={{ color: "#000", fontSize: "13px" }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      {/* BUTTON */}
      <button
        style={{
          width: "100%",
          marginTop: "20px",
          padding: "12px",
          borderRadius: "10px",
          border: highlight ? "none" : "1px solid #3b82f6",
          background: highlight ? "#3b82f6" : "transparent",
          color: highlight ? "#fff" : "#3b82f6",
          fontWeight: "500",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>

      {/* FEATURES */}
      <div style={{ marginTop: "20px" }}>
        <p style={{ fontWeight: "500", marginBottom: "10px" }}>
          Includes:
        </p>

        {features.map((f, i) => (
          <div key={i} style={featureItem}>
<div style={checkbox}>
  ✓
</div>
            <span>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function YearlyCheckout() {
  const [country, setCountry] = useState("United States");
const [showDropdown, setShowDropdown] = useState(false);
const dropdownRef = useRef();

useEffect(() => {
  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setShowDropdown(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);
const countries = [
  "United States",
  "India",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
];
  return (
    <div style={wrapper}>
      {/* LEFT */}
<div style={{ 
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch" // ✅ THIS FIXES LEFT ALIGN
}}>
  <BasicPlanCard />

  <AdvancedPlanCard />

  <PlanBox
    title="Premium Plan"
    desc="Best designed for independent artists with a purpose"
    price="$3,558/yearly"
  />
</div>
        

      {/* RIGHT */}
<div style={{ flex: 1 }}>
  <div style={checkoutCard}>
  <h3 style={sectionTitle}>Contact information</h3>

  <label style={label}>Email</label>
  <input style={stripeInput} placeholder="email@example.com" />

  <h3 style={{ ...sectionTitle, marginTop: "20px" }}>
    Payment method
  </h3>

  <label style={label}>Card information</label>

  {/* CARD INPUT WITH LOGOS */}
  <div style={cardWrapperBox}>
    <input
      style={{ ...stripeInput, border: "none", margin: 0 }}
      placeholder="1234 1234 1234 1234"
    />

    <div style={cardIcons}>
      <img src="/images/visa.png" style={cardImg} />
      <img src="/images/mastercard.png" style={cardImg} />
      <img src="/images/amex.png" style={cardImg} />
      <img src="/images/jcb.png" style={cardImg} />
    </div>
  </div>

  {/* EXP + CVC */}
  <div style={{ display: "flex" }}>
    <input style={halfInputLeft} placeholder="MM / YY" />
    <input style={halfInputRight} placeholder="CVC" />
  </div>

  <label style={label}>Cardholder name</label>
  <input style={stripeInput} placeholder="Full name on card" />

  <label style={label}>Billing address</label>
  <div style={{ position: "relative" }} ref={dropdownRef}>
  <input
    value={country}
    onChange={(e) => setCountry(e.target.value)}
    onFocus={() => setShowDropdown(true)}
    style={stripeInput}
  />

  {showDropdown && (
    <div style={dropdown}>
      {countries
        .filter((c) =>
          c.toLowerCase().includes(country.toLowerCase())
        )
        .map((c, i) => (
         <div
  key={i}
  style={dropdownItem}
onMouseEnter={(e) => (e.target.style.background = "#f9fafb")}
onMouseLeave={(e) => (e.target.style.background = "#fff")}
  onClick={() => {
    setCountry(c);
    setShowDropdown(false);
  }}
>
            {c}
          </div>
        ))}
    </div>
  )}
</div>
  <input style={stripeInput} placeholder="Address" />

  <p style={manualLink}>Enter address manually</p>

  {/* SAVE BOX */}
  <div style={saveStripe}>
    <input type="checkbox" style={customCheckbox} />
    <div>
      <p style={{ margin: 0 }}>
        Save my information for faster checkout
      </p>
      <span style={{ fontSize: "12px", color: "#6b7280" }}>
        Securely pay everywhere
      </span>
    </div>
  </div>
  

  {/* PHONE */}
  <div style={phoneWrapper}>
  <select style={countryCode}>
    <option>🇺🇸 +1</option>
    <option>🇮🇳 +91</option>
    <option>🇬🇧 +44</option>
    <option>🇨🇦 +1</option>
  </select>

  <input
    style={phoneInput}
    placeholder="Enter phone number"
  />
</div>

  {/* TERMS */}
  <div style={termsBox}>
    <input type="checkbox" style={customCheckbox} />
    <span>
      I agree to Terms of Service and Privacy Policy
    </span>
  </div>

  <button style={subscribeStripe}>Subscribe</button>
</div>

  </div>
    </div>
  );
}

function PlanBox({ title, desc, price, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
  background: "#f8fafc",
  padding: "22px",
  borderRadius: "18px",
  marginTop: "15px",
  cursor: "pointer",

  width: "100%",             // ✅ same width
  boxSizing: "border-box",

  border: "2px solid #e5e7eb", // ✅ visible border
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
}}
    >
      <h4 style={{ 
        margin: 0, 
        color: "#000",        // ✅ BLACK TEXT
        fontWeight: "600"
      }}>
        {title}
      </h4>

      <p style={{ 
        fontSize: "14px", 
        color: "#000",        // ✅ BLACK TEXT
        margin: "8px 0" 
      }}>
        {desc}
      </p>

      <h3 style={{ 
        marginTop: "12px", 
        color: "#000",        // ✅ BLACK TEXT
        fontWeight: "600"
      }}>
        {price}
      </h3>
    </div>
  );
}
function BasicPlanCard() {
  return (
    <div style={basicCard}>
      <h4 style={title}>Basic Plan</h4>

      <p style={desc}>
        Best for those who simply love art.
      </p>

      <h3 style={price}>$228/yearly</h3>
    </div>
  );
}

function Feature({ text, icon }) {
  return (
    <div style={featureItem}>
      {icon}
      <span>{text}</span>
    </div>
  );
}


const cardWrapper = {
  display: "flex",
  gap: "20px",
  marginTop: "40px",
};

const badge = {
  fontSize: "11px",
  background: "#e5e7eb",
  padding: "5px 10px",
  borderRadius: "999px",
  display: "inline-block", // ✅ important
  marginBottom: "10px",
  color: "#000",
};

const toggleBtn = {
  padding: "6px 16px",
  borderRadius: "999px",
  cursor: "pointer",
};  

const checkbox = {
  width: "18px",
  height: "18px",
  border: "2px solid #3b82f6",
  borderRadius: "4px",
  display: "flex",
  justifyContent: "center",
  fontSize: "12px",
  color: "#3b82f6",
};



const secondaryBtn = {
  flex: 1,
  padding: "10px",
  borderRadius: "999px",
  border: "1px solid #e5e7eb",
  background: "#fff",
};


const wrapper = {
  display: "flex",
  gap: "30px",
  marginTop: "40px",
  alignItems: "flex-start", // ✅ IMPORTANT
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const toggleWrapper = {
  display: "flex",
  background: "#e5e7eb",
  borderRadius: "999px",
  padding: "4px",
};

const activeToggle = {
  padding: "6px 14px",
  background: "#3b82f6",
  color: "#fff",
  borderRadius: "999px",
};

const inactiveToggle = {
  padding: "6px 14px",
  color: "#000",
};
const btnRow = {
  display: "flex",
  gap: "12px",
  marginTop: "20px",
};

const purchaseBtn = {
  flex: 1,
  padding: "12px",
  borderRadius: "999px",
  border: "none",
  background: "#4f46e5",
  color: "#fff",
  fontWeight: "500",
  display: "flex",            // ✅
  alignItems: "center",       // ✅
  justifyContent: "center",   // ✅
  gap: "8px",                 // ✅ spacing between icon + text
};

const knowBtn = {
  flex: 1,
  padding: "12px",
  borderRadius: "999px",
  border: "none",
  background: "#e5e7eb",
  color: "#000",
  display: "flex",            // ✅
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
};

const featureBox = {
  marginTop: "12px",
  padding: "16px",
  borderRadius: "14px",
  background: "#f1f5f9",
  border: "2px solid rgba(59,130,246,0.2)",
};

const featureItem = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "10px",
  fontSize: "13px",
  color: "#64748b", // ✅ softer grey like UI
};

const iconCircle = {
  width: "20px",
  height: "20px",
  borderRadius: "50%",
  border: "2px solid #3b82f6",
  display: "flex",
  justifyContent: "center",
  fontSize: "12px",
  color: "#3b82f6",
};
const input = {
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb",
  marginTop: "8px",
  marginBottom: "10px",
};

const saveBox = {
  display: "flex",
  gap: "10px",
  marginTop: "10px",
};

const subscribeBtn = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  marginTop: "15px",
};
function AdvancedPlanCard() {
  return (
    <div style={advancedWrapper}>
      
      {/* TOP CARD */}
      <div style={advancedCard}>
        <h4 style={title}>Advanced Plan</h4>

        <p style={desc}>
          Exclusively crafted for true art connoisseurs.
        </p>

        <h3 style={price}>$1,190/yearly</h3>
      </div>

      {/* BUTTONS */}
      <div style={btnRow}>
        <button style={purchaseBtn}>
          <CreditCard size={16} /> Purchase
        </button>

        <button style={knowBtn}>
          <Calendar size={16} /> Know more
        </button>
      </div>

      {/* FEATURES */}
      <div style={featureBox}>
<Feature text="Create and share Private Collection" icon={<Sparkles size={16} color="#64748b" />} />
<Feature text="Custom reports and private collection" icon={<Box size={16} color="#64748b" />} />
<Feature text="Priority listing in search" icon={<Search size={16} color="#64748b" />} />
<Feature text="Enhanced 24/7 Support" icon={<Headphones size={16} color="#64748b" />} />
<Feature text="Analytics on artwork views" icon={<BarChart size={16} color="#64748b" />} />
      </div>
    </div>
  );
}


const basicCard = {
  background: "#f8fafc",
  padding: "22px",
  borderRadius: "18px",
  border: "2px solid #e5e7eb", // ✅ stronger border
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  marginTop: "15px",
  width: "100%",              // ✅ ensure full width
  boxSizing: "border-box",
};

const advancedWrapper = {
  background: "#e0edff",
  boxShadow: "0 10px 30px rgba(59,130,246,0.2)",
  padding: "20px",   // 🔥 increase from 16 → 20
  borderRadius: "20px",
  border: "2px solid #93c5fd",
  marginTop: "15px",
};

const advancedCard = {
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "16px",
};

const title = {
  margin: 0,
  color: "#000",
  fontWeight: "600",
};

const desc = {
  margin: "8px 0",
  color: "#000",
  fontSize: "14px",
};

const price = {
  marginTop: "10px",
  color: "#000",
};

const checkoutCard = {
  background: "#fff",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};
const sectionTitle = {
  marginBottom: "10px",
  color: "#000",
  textAlign: "left",
  width: "100%",   // ✅ IMPORTANT
};

const label = {
  fontSize: "13px",
  color: "#000",
  display: "block",   // ✅ forces left
  textAlign: "left",  // ✅
};

const stripeInput = {
  width: "100%",
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  marginTop: "6px",
  marginBottom: "12px",
  outline: "none",
  background: "#fff",   // ✅ IMPORTANT
  color: "#000",        // ✅ black text
};

const cardWrapperBox = {
  display: "flex",
  alignItems: "center",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  padding: "0 10px",
  marginTop: "6px",
  marginBottom: "12px",
  background: "#fff",   // ✅ IMPORTANT
};

const cardIcons = {
  display: "flex",
  gap: "6px",
};

const cardImg = {
  width: "32px",
};

const halfInputLeft = {
  flex: 1,
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRight: "none",
  borderRadius: "8px 0 0 8px",
  background: "#fff",   // ✅ FIX
  color: "#000",
};

const halfInputRight = {
  flex: 1,
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "0 8px 8px 0",
  background: "#fff",   // ✅ FIX
  color: "#000",
};  
const selectBox = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  marginTop: "6px",
  marginBottom: "10px",
  cursor: "pointer",
  background: "#fff",   // ✅ white like design
  color: "#000",        // ✅ black text
};


const manualLink = {
  fontSize: "12px",
  color: "#2563eb",
  cursor: "pointer",
  marginBottom: "10px",
};

const saveStripe = {
  display: "flex",
  gap: "12px",
  marginTop: "15px",
  padding: "12px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  background: "#fff",
  alignItems: "flex-start",
  color: "#000", // ✅ ADD
};

const termsBox = {
  display: "flex",
  gap: "10px",
  fontSize: "12px",
  marginTop: "10px",
  color: "#000", // ✅ ADD
};


const subscribeStripe = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  marginTop: "15px",
  fontWeight: "500",
};
const dropdown = {
  position: "absolute",
  top: "100%",
  scrollBehavior: "smooth",
  left: 0,
  right: 0,
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",             // ✅ smoother
  marginTop: "6px",
  zIndex: 10,
  maxHeight: "180px",
  overflowY: "auto",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)", // ✅ nice shadow
};
const dropdownItem = {
  padding: "10px 14px",
  cursor: "pointer",
  borderBottom: "1px solid #f1f5f9",
  color: "#000",              // ✅ BLACK TEXT
  textAlign: "left",          // ✅ LEFT ALIGN
  fontSize: "14px",
  background: "#fff",
};

const dropdownItemHover = {
  background: "#f3f4f6",
};

const customCheckbox = {
  width: "16px",
  height: "16px",
  accentColor: "#4f46e5",
  cursor: "pointer",
  marginTop: "3px", // ✅ ALIGN FIX
};

const phoneWrapper = {
  display: "flex",
  marginTop: "10px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  overflow: "hidden",
  background: "#fff",
};

const countryCode = {
  padding: "10px",
  border: "none",
  borderRight: "1px solid #e5e7eb",
  background: "#fff",
  cursor: "pointer",
  color: "#000",
};

const phoneInput = {
  flex: 1,
  padding: "10px",
  border: "none",
  outline: "none",
  color: "#000",
  background: "#fff",
};