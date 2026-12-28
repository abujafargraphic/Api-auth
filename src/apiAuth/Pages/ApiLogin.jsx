
import { useNavigate } from "react-router";
import { useState, useContext } from "react";
import { ApiAuthContext } from "../context/ApiAuthContext";

function ApiLogin() {
 const { login } = useContext(ApiAuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
 async function handleSubmit(e) {
  e.preventDefault();

  try {
    setError("");

    const response = await fetch(
      "https://dummyjson.com/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Invalid username or password");
    }

    const data = await response.json();

    login(data);
    navigate("/api-dashboard");

  } catch (err) {
    setError(err.message);
  }
}
  return (
    <div>
      <h1>API Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
      {error && <p>{error}</p>} 
    </div>
  );
}

export default ApiLogin;
