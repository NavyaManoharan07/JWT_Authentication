import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link,useNavigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Listing from "./pages/Listing";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [message, setMessage] = useState("");
  const navigate=useNavigate();

  const handleLogin = async () => {
  setMessage("Logging in...");
  try {
    const res = await fetch("http://127.0.0.1:8000/api/token/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    console.log("Response from backend:", data); // 👈 Log data in console

    if (res.ok && data.access && data.refresh) {
      // ✅ Store tokens
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);

      console.log("Access Token:", data.access);
      console.log("Refresh Token:", data.refresh);

      setAccessToken(data.access);
      setMessage("✅ Login successful!");
      navigate("/listing", { replace: true });
    } else {
      setMessage("❌ Invalid credentials!");
    }
  } catch (error) {
    console.error("Login error:", error);
    setMessage("⚠️ Server error. Please try again later.");
  }
};

  const callProtectedAPI = async () => {
    if (!accessToken) {
      setMessage("⚠️ Please login first!");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/listings/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response from backend");
      }

      if (res.ok) {
        setMessage(`✅ ${data.message}`);
      } else {
        setMessage(`❌ Error: ${data.detail || "Unauthorized"}`);
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Failed to fetch protected data.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🔐 JWT Login System</h1>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
        style={{ margin: "10px", padding: "8px" }}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{ margin: "10px", padding: "8px" }}
      />
      <div>
        <button onClick={handleLogin} style={{ margin: "10px", padding: "10px 20px" }}>
          Login
        </button>
        
      </div>

      <p style={{ marginTop: "20px", color: "blue" }}>{message}</p>

      <Link to="/signup">Don’t have an account? Signup here</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/listing" element={<Listing />} />  
      </Routes>
    </Router>
  );
}

export default App;
