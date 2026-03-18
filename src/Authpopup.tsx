import { useState } from "react";
import API from "./api";
import "./style.css";

function AuthPopup({ setIsLogin }: any) {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    if (!email || !password) {
      alert("Enter email & password ❌");
      return;
    }

    try {
      if (isLoginMode) {
        const res = await API.post("/login", { email, password });

        localStorage.setItem("token", res.data.token);
        setIsLogin(true);
      } else {
        if (!name) return alert("Enter name ❌");

        await API.post("/signup", { name, email, password });

        alert("Signup Success ✅");
        setIsLoginMode(true);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLoginMode ? "Welcome Back 👋" : "Create Account 🚀"}</h2>

        {!isLoginMode && (
          <input
            type="text"
            placeholder="👤 Full Name"
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="📧 Email Address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="🔒 Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isLoginMode ? "Login" : "Signup"}
        </button>

        <p>
          {isLoginMode ? "New here?" : "Already have account?"}{" "}
          <span onClick={() => setIsLoginMode(!isLoginMode)}>
            {isLoginMode ? "Create account" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthPopup;