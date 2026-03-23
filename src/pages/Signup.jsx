import "./login.css";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const initialBalls = [
  { id: "ball1", x: 30, y: 70, size: 220, color: "rgba(167, 139, 250, 0.8)" },
  { id: "ball2", x: 380, y: 40, size: 200, color: "rgba(37, 99, 235, 0.8)" },
  { id: "ball3", x: 760, y: 90, size: 210, color: "rgba(240, 114, 182, 0.8)" },
  { id: "ball4", x: 100, y: 340, size: 180, color: "rgba(34, 211, 238, 0.8)" },
  { id: "ball5", x: 850, y: 280, size: 170, color: "rgba(234, 179, 8, 0.8)" },
  { id: "ball6", x: 1160, y: 260, size: 190, color: "rgba(107, 33, 168, 0.8)" },
  { id: "ball7", x: 680, y: 520, size: 200, color: "rgba(16, 185, 129, 0.75)" },
  { id: "ball8", x: 1050, y: 530, size: 170, color: "rgba(236, 72, 153, 0.75)" },
];
export default function Signup() {
  const navigate = useNavigate();

  const mouse = useRef({ x: 0, y: 0 });
  const ballState = useRef(initialBalls.map((b) => ({ ...b, offsetX: 0, offsetY: 0 })));
  const ballEls = useRef([]);

  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    const animate = () => {
      ballState.current = ballState.current.map((ball, idx) => {
        const dx = ball.x - mouse.current.x;
        const dy = ball.y - mouse.current.y;

        const el = ballEls.current[idx];
        if (el) {
          el.style.transform = `translate(${dx * 0.02}px, ${dy * 0.02}px)`;
        }

        return ball;
      });

      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const handleSignup = () => {
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }
    setError("");
    alert("Signup success 🚀");
  };

  return (
    <div className="login-container">
      
      {/* BALLS */}
      <div className="ball-shell">
        {ballState.current.map((ball, i) => (
          <div
            key={ball.id}
            ref={(el) => (ballEls.current[i] = el)}
            className="ball"
            style={{
              width: ball.size,
              height: ball.size,
              background: ball.color,
              left: ball.x,
              top: ball.y,
            }}
          />
        ))}
      </div>

      {/* CARD */}
      <div className="login-card">

        <div className="logo-wrapper">
          <img src="/images/Logo.png" className="app-logo" />
        </div>

        <h2>Create your Deckoviz account ✨</h2>
        <p>Start your journey</p>

        <input name="name" placeholder="Full Name" onChange={handleChange} />

        <input type="date" name="dob" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        {/* OTP */}
        <div className="password-wrapper">
          <input name="otp" placeholder="Enter OTP" onChange={handleChange} />
          <span className="toggle-password">Send</span>
        </div>

        {/* PASSWORD */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        {form.confirmPassword &&
          form.password !== form.confirmPassword && (
            <p className="error-text">Passwords do not match</p>
          )}

        <button onClick={handleSignup}>Sign Up</button>

        <span onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          Already have an account? Login
        </span>

        {error && <p className="error-text">{error}</p>}
      </div>
    </div>
  );
}