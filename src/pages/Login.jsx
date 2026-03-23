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

export default function Login() {
  const [loginError, setLoginError] = useState("");
const [showErrorBox, setShowErrorBox] = useState(false);

  const handleLogin = () => {
  if (email !== "abc@gmail.com" || password !== "test-123") {
    setLoginError("Invalid email or password ❌");
    setShowErrorBox(true);

    setTimeout(() => setShowErrorBox(false), 3000);
    return;
  }

  // ✅ SUCCESS
  setLoginError("Login successful ✅");
  setShowErrorBox(true);

  // 👉 redirect after 1.5 sec (so user sees popup)
  setTimeout(() => {
    setShowErrorBox(false);
    navigate("/profile");
  }, 1500);
};
    const navigate = useNavigate(); 
  const mouse = useRef({ x: 0, y: 0 });
  const ballState = useRef(initialBalls.map((ball) => ({ ...ball, offsetX: 0, offsetY: 0 })));
  const ballEls = useRef([]);
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [emailError, setEmailError] = useState("");
const [showPassword, setShowPassword] = useState(false);
const validateEmail = (value) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(value)) {
    setEmailError("Invalid email format");
  } else {
    setEmailError("");
  }
};

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    const animate = () => {
      const threshold = 240;
      const strength = 0.18;

      ballState.current = ballState.current.map((ball, idx) => {
        const cx = ball.x + ball.offsetX + ball.size / 2;
        const cy = ball.y + ball.offsetY + ball.size / 2;

        const dx = cx - mouse.current.x;
        const dy = cy - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let nextOffsetX = ball.offsetX * 0.95;
        let nextOffsetY = ball.offsetY * 0.95;

        if (dist < threshold && dist > 0.001) {
          const force = (threshold - dist) / threshold;
          const repelX = (dx / dist) * force * strength * 120;
          const repelY = (dy / dist) * force * strength * 120;

          nextOffsetX = Math.max(-120, Math.min(120, ball.offsetX + repelX));
          nextOffsetY = Math.max(-120, Math.min(120, ball.offsetY + repelY));
        }

        const updatedBall = { ...ball, offsetX: nextOffsetX, offsetY: nextOffsetY };

        const el = ballEls.current[idx];
        if (el) {
          el.style.left = `${ball.x + nextOffsetX}px`;
          el.style.top = `${ball.y + nextOffsetY}px`;
        }

        return updatedBall;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="login-container">
      {showErrorBox && (
  <div className="popup-error">
    {loginError}
  </div>
)}
      <div className="ball-shell">
        {ballState.current.map((ball, idx) => (
          <div
            key={ball.id}
            ref={(el) => (ballEls.current[idx] = el)}
            className="ball"
            style={{
              width: `${ball.size}px`,
              height: `${ball.size}px`,
              background: ball.color,
              left: `${ball.x}px`,
              top: `${ball.y}px`,
            }}
          />
        ))}
      </div>

      <div className="login-card">
        <div className="logo-wrapper">
          <img src="/images/Logo.png" alt="Deckoviz Logo" className="app-logo" />
        </div>
        <h2>Welcome back to Deckoviz</h2>
        <p>Login to your Deckoviz account</p>

<input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value);
    validateEmail(e.target.value);
  }}
/>

<div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <span
    className="toggle-password"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
</div>

<button onClick={handleLogin}>Login</button>

<span onClick={() => navigate("/signup")} style={{ cursor: "pointer" }}>
  Don't have an account? Sign up
</span>
      </div>
    </div>
  );
}
