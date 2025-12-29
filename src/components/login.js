import React, { useState } from "react";

function Login({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false); // toggle login/register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // ----- LOGIN -----
  const handleLogin = async (e) => {
    e.preventDefault();
    // const navigate = useNavigator();

    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    // console.log("data", data.user["id"])

    if (!response.ok) {
      setMessage(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("userId", JSON.stringify(data.user["id"]))
      // navigate("/productCard")
      onLoginSuccess()
  };

  // ----- REGISTER -----
  const handleRegister = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    setMessage(data.message);

    if (response.ok) setIsRegister(false); // go to login page
  };

  return (
    <div
      style={{
        width: "360px",
        margin: "70px auto",
        padding: "25px",
        borderRadius: "12px",
        background: "white",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        {isRegister ? "Create Account" : "Login"}
      </h2>

      {/* FORM */}
      <form onSubmit={isRegister ? handleRegister : handleLogin}>
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputBox}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputBox}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputBox}
        />

        <button type="submit" style={submitBtn}>
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      {/* MESSAGE */}
      {message && (
        <p style={{ color: "red", marginTop: "10px", textAlign: "center" }}>
          {message}
        </p>
      )}

      {/* SWITCH LOGIN <-> REGISTER */}
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        {isRegister ? (
          <>
            Already have an account?{" "}
            <span
              style={linkStyle}
              onClick={() => {
                setIsRegister(false);
                setMessage("");
              }}
            >
              Login
            </span>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <span
              style={linkStyle}
              onClick={() => {
                setIsRegister(true);
                setMessage("");
              }}
            >
              Register
            </span>
          </>
        )}
      </p>
    </div>
  );
}

/* ----------- INLINE CSS OBJECTS ----------- */
const inputBox = {
  width: "100%",
  padding: "12px",
  margin: "8px 0",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const submitBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#4a4aff",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

const linkStyle = {
  color: "blue",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Login;
