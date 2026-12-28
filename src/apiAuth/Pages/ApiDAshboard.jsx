import { useContext } from "react";
import { ApiAuthContext } from "../context/ApiAuthContext";

function ApiDashboard() {
  const { user } = useContext(ApiAuthContext);

  return (
    <div>
      <h1>Welcome, {user.firstName}</h1>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <img src={user.image} alt="User profile" />
    </div>
  );
}

export default ApiDashboard;