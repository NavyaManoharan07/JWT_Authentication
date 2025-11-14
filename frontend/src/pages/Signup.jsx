import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      console.log("🟦 Sending signup request..."); // ✅ Debug log

      const response = await fetch("http://127.0.0.1:8000/api/accounts/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      console.log("🟨 Response status:", response.status); // ✅ Debug log
      const data = await response.json();
      console.log("📩 Signup response:", data); // ✅ Debug log

    if (response.ok) {
      setMessage("✅ Signup successful! Redirecting to login...");
      console.log("✅ Signup successful — navigating to login in 1.5s...");

      setTimeout(() => {
       console.log("🚀 Redirecting now...");
       navigate("/");
      }, 1500);
    } else {
      setMessage(`❌ ${data.error || "Signup failed!"}`);
    }

    } catch (error) {
      console.error("❌ Error during signup:", error);
      setMessage("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div style={{ margin: "100px auto", width: "300px", textAlign: "center" }}>
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: "5px" }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: "5px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: "5px" }}
        />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Signup;
