import { useContext } from "react";
import { ApiAuthContext } from "../context/ApiAuthContext";
import { useNavigate } from "react-router";

function ApiDashboard() {
  const { user, logout } = useContext(ApiAuthContext);
  const navigate = useNavigate();

  function handleLogout() {
  logout();
  navigate("/api-login");
}

  return (
    <div>
      <h1>Welcome, {user.firstName}</h1>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <img src={user.image} alt="User profile" />
      <button onClick={() => navigate("/api-profile")}>
  View API Profile
</button>
      <button onClick={handleLogout}>
  Logout
</button>
    </div>
  );
}

export default ApiDashboard;